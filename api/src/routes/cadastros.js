import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { Router } from "express";
import multer from "multer";
import { z } from "zod";
import { query } from "../db.js";
import {
  EMAIL_SERVICE_API_KEY,
  EMAIL_SERVICE_APP,
  EMAIL_SERVICE_URL,
} from "../config/env.js";
import { sendTemplateEmail } from "../../../../infra/api-contract/email-client.js";
import {
  buildProtocolo,
  buildSubmissionError,
  buildSubmissionSuccess,
} from "../../../../infra/api-contract/submission-response.js";

const router = Router();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadDir = path.resolve(
  __dirname,
  "../../",
  process.env.UPLOAD_DIR || "uploads"
);

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const maxFileSizeMb = Number(process.env.MAX_FILE_SIZE_MB) || 5;
const allowedMimeTypes = new Set([
  "application/pdf",
  "image/jpeg",
  "image/jpg",
  "image/png",
]);

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadDir),
  filename: (_req, file, cb) => {
    const safeName = file.originalname.replace(/[^\w.\-() ]/g, "_");
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e6)}`;
    cb(null, `${unique}-${safeName}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: maxFileSizeMb * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (!allowedMimeTypes.has(file.mimetype)) {
      return cb(new Error("Tipo de arquivo não permitido. Use PDF, JPG ou PNG."));
    }
    return cb(null, true);
  },
});

const cadastroFieldsSchema = z.object({
  nome: z.string().trim().min(3).max(200),
  cpf: z.string().regex(/^\d{11}$/),
  rg: z.string().trim().max(30).optional().default(""),
  nascimento: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  plano: z.string().trim().min(2).max(40),
  email: z.string().trim().email().max(160),
  telefone: z.string().regex(/^\d{10,11}$/),
  cep: z.string().regex(/^\d{8}$/),
  rua: z.string().trim().min(2).max(180),
  numero: z.string().trim().min(1).max(20),
  complemento: z.string().trim().max(120).optional().default(""),
  bairro: z.string().trim().min(2).max(120),
  cidade: z.string().trim().min(2).max(120),
  estado: z.string().length(2),
  observacoes: z.string().trim().max(4000).optional().default(""),
  lgpd: z.enum(["true", "false"]).refine((v) => v === "true", {
    message: "Aceite da LGPD é obrigatório.",
  }),
});

/**
 * Salva metadados de um documento enviado no formulário.
 * @param {string} cadastroId - ID do cadastro vinculado.
 * @param {string} tipo - Tipo do documento (identidade ou comprovante).
 * @param {Express.Multer.File} file - Arquivo enviado via multer.
 */
async function saveDocumento(cadastroId, tipo, file) {
  await query(
    `INSERT INTO documentos (
      cadastro_id, tipo, filename, original_name, mime_type, size_bytes
    ) VALUES ($1, $2, $3, $4, $5, $6)`,
    [
      cadastroId,
      tipo,
      file.filename,
      file.originalname,
      file.mimetype,
      file.size,
    ]
  );
}

router.post(
  "/",
  upload.fields([
    { name: "docIdentidade", maxCount: 1 },
    { name: "docComprovante", maxCount: 1 },
  ]),
  async (req, res) => {
    const parsed = cadastroFieldsSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json(
        buildSubmissionError({
          message: "Dados inválidos. Revise o formulário de cadastro.",
          code: "VALIDATION_ERROR",
          errors: parsed.error.flatten().fieldErrors,
        })
      );
    }

    const data = parsed.data;
    const protocolo = buildProtocolo("SM");

    try {
      const result = await query(
        `INSERT INTO cadastros (
          protocolo, nome, cpf, rg, nascimento, plano, email, telefone,
          cep, rua, numero, complemento, bairro, cidade, estado,
          observacoes, lgpd_aceito
        ) VALUES (
          $1, $2, $3, $4, $5, $6, $7, $8,
          $9, $10, $11, $12, $13, $14, $15,
          $16, $17
        )
        RETURNING id, protocolo, created_at`,
        [
          protocolo,
          data.nome,
          data.cpf,
          data.rg || null,
          data.nascimento,
          data.plano,
          data.email.toLowerCase(),
          data.telefone,
          data.cep,
          data.rua,
          data.numero,
          data.complemento || null,
          data.bairro,
          data.cidade,
          data.estado.toUpperCase(),
          data.observacoes || null,
          true,
        ]
      );

      const cadastro = result.rows[0];
      const files = req.files || {};

      if (files.docIdentidade?.[0]) {
        await saveDocumento(cadastro.id, "identidade", files.docIdentidade[0]);
      }

      if (files.docComprovante?.[0]) {
        await saveDocumento(cadastro.id, "comprovante", files.docComprovante[0]);
      }

      const successPayload = {
        id: cadastro.id,
        protocolo: cadastro.protocolo,
        createdAt: cadastro.created_at,
      };

      try {
        await sendTemplateEmail({
          baseUrl: EMAIL_SERVICE_URL,
          apiKey: EMAIL_SERVICE_API_KEY,
          app: EMAIL_SERVICE_APP,
          to: data.email.toLowerCase(),
          template: "cadastro-confirmacao",
          variables: {
            nome: data.nome,
            protocolo: cadastro.protocolo,
            plano: data.plano,
          },
        });

        return res.status(201).json(
          buildSubmissionSuccess({
            ...successPayload,
            message:
              "Cadastro enviado com sucesso. Enviamos uma confirmação para o seu e-mail.",
          })
        );
      } catch (emailError) {
        console.error("Erro ao enviar e-mail de confirmação:", emailError);

        return res.status(201).json(
          buildSubmissionSuccess({
            ...successPayload,
            message:
              "Cadastro enviado com sucesso. Não foi possível enviar o e-mail de confirmação.",
            meta: {
              protocolo: cadastro.protocolo,
            },
          })
        );
      }
    } catch (error) {
      console.error("Erro ao salvar cadastro:", error);
      return res.status(500).json(
        buildSubmissionError({
          message: "Erro interno ao salvar o cadastro.",
          code: "INTERNAL_ERROR",
        })
      );
    }
  }
);

router.get("/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const result = await query(
      `SELECT id, protocolo, nome, email, telefone, plano, cidade, estado, created_at
       FROM cadastros
       WHERE id::text = $1 OR protocolo = $1
       LIMIT 1`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Cadastro não encontrado." });
    }

    return res.json(result.rows[0]);
  } catch (error) {
    console.error("Erro ao buscar cadastro:", error);
    return res.status(500).json({ message: "Erro interno ao buscar o cadastro." });
  }
});

export default router;

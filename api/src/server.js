import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import multer from "multer";
import { query, waitForDb } from "./db.js";
import { ensureSchema } from "./ensureSchema.js";
import cadastrosRouter from "./routes/cadastros.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadDir = path.resolve(
  __dirname,
  "../",
  process.env.UPLOAD_DIR || "uploads"
);

const app = express();
const PORT = Number(process.env.PORT) || 3002;
const ADMIN_TOKEN = process.env.ADMIN_TOKEN || "saudemais-admin";

app.use(cors());
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", async (_req, res) => {
  try {
    await query("SELECT 1");
    return res.json({
      ok: true,
      service: "saudemais-api",
      database: "up",
      time: new Date().toISOString(),
    });
  } catch (error) {
    return res.status(503).json({
      ok: false,
      service: "saudemais-api",
      database: "down",
      message: error.message,
    });
  }
});

/**
 * Middleware que exige token de administrador nas rotas de listagem.
 */
function requireAdmin(req, res, next) {
  const token = req.get("x-admin-token") || req.query.token;
  if (token !== ADMIN_TOKEN) {
    return res.status(401).json({ message: "Não autorizado." });
  }
  return next();
}

app.get("/api/admin/cadastros", requireAdmin, async (_req, res) => {
  try {
    const result = await query(
      `SELECT id, protocolo, nome, email, telefone, plano, cidade, estado, created_at
       FROM cadastros
       ORDER BY created_at DESC
       LIMIT 100`
    );
    return res.json({ items: result.rows });
  } catch (error) {
    console.error("Erro ao listar cadastros:", error);
    return res.status(500).json({ message: "Erro ao listar cadastros." });
  }
});

app.use("/api/cadastros", cadastrosRouter);

app.use((error, _req, res, next) => {
  if (error instanceof multer.MulterError) {
    if (error.code === "LIMIT_FILE_SIZE") {
      return res.status(400).json({
        message: `Arquivo muito grande. Máximo ${process.env.MAX_FILE_SIZE_MB || 5}MB.`,
      });
    }
    return res.status(400).json({ message: error.message });
  }

  if (error?.message?.includes("Tipo de arquivo")) {
    return res.status(400).json({ message: error.message });
  }

  return next(error);
});

async function start() {
  try {
    await waitForDb();
    await ensureSchema();
    app.listen(PORT, () => {
      console.log(`Saúde Mais API em http://localhost:${PORT}`);
      console.log(`Uploads em ${uploadDir}`);
    });
  } catch (error) {
    console.error("Não foi possível conectar ao PostgreSQL:", error.message);
    process.exit(1);
  }
}

start();

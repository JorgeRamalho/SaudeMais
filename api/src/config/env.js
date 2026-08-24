import dotenv from "dotenv";

dotenv.config();

export const EMAIL_SERVICE_URL = process.env.EMAIL_SERVICE_URL ?? "http://localhost:3010";
export const EMAIL_SERVICE_API_KEY =
  process.env.EMAIL_SERVICE_API_KEY ?? "dev-saudemais-key";
export const EMAIL_SERVICE_APP = process.env.EMAIL_SERVICE_APP ?? "saudemais";

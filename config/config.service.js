import { resolve } from "node:path";
import dotenv from "dotenv";

const envPath = {
  development: "dotenv.dev",
  prouduction: "dotenv.prod",
};

dotenv.config({ path: resolve(`./config/${envPath.development}`) });

export const PORT = process.env.PORT || 5000;

export const DB_URI = process.env.DB_URI;

export const SALT = Number(process.env.SALT);

export const ENCRYPTION_SECRET = process.env.ENCRYPTION_SECRET_KEY;

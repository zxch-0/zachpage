import { DEFAULT_CONTENT, sanitizeContent } from "./content";

/**
 * Accès base de données PostgreSQL (pure JS, driver `pg`).
 * Pas de moteur binaire à télécharger → démarrage rapide sur Render.
 * Si DATABASE_URL est absent ou la base injoignable, le site reste en ligne
 * avec le contenu par défaut.
 */

const globalForDb = globalThis;

export function dbConfigured() {
  return Boolean(process.env.DATABASE_URL);
}

function getPool() {
  if (!process.env.DATABASE_URL) return null;
  if (!globalForDb.__zachPool) {
    const { Pool } = require("pg");
    const ssl = /render\.com|sslmode=require|\?ssl=true/.test(process.env.DATABASE_URL)
      ? { rejectUnauthorized: false }
      : undefined;
    globalForDb.__zachPool = new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl,
      max: 5,
      idleTimeoutMillis: 30_000,
    });
    globalForDb.__zachPool.on("error", (err) => console.warn("[db] pool error:", err?.message));
  }
  return globalForDb.__zachPool;
}

const SCHEMA = `
  CREATE TABLE IF NOT EXISTS "SiteContent" (
    "id" TEXT PRIMARY KEY,
    "data" JSONB NOT NULL,
    "updatedAt" TIMESTAMPTZ NOT NULL
  );
  CREATE TABLE IF NOT EXISTS "Upload" (
    "id" TEXT PRIMARY KEY,
    "filename" TEXT NOT NULL,
    "mimeType" TEXT NOT NULL,
    "data" BYTEA NOT NULL,
    "createdAt" TIMESTAMPTZ NOT NULL
  );
  CREATE INDEX IF NOT EXISTS "Upload_createdAt_idx" ON "Upload" ("createdAt");
`;

let schemaPromise = null;

/** Crée les tables au premier accès (idempotent). */
export function ensureSchema() {
  const pool = getPool();
  if (!pool) return Promise.reject(new Error("DATABASE_URL manquant"));
  if (!schemaPromise) {
    schemaPromise = pool.query(SCHEMA).catch((err) => {
      schemaPromise = null;
      throw err;
    });
  }
  return schemaPromise;
}

export async function query(text, params) {
  const pool = getPool();
  if (!pool) throw new Error("DATABASE_URL manquant");
  await ensureSchema();
  return pool.query(text, params);
}

/** Lit le contenu du site (fallback = contenu par défaut). */
export async function getContent() {
  try {
    const res = await query('SELECT "data" FROM "SiteContent" WHERE "id" = $1', ["main"]);
    if (!res.rows.length) return DEFAULT_CONTENT;
    return sanitizeContent(res.rows[0].data);
  } catch (error) {
    if (process.env.NODE_ENV !== "test") {
      console.warn("[content] lecture impossible, contenu par défaut :", error?.message);
    }
    return DEFAULT_CONTENT;
  }
}

export async function saveContent(content) {
  const clean = sanitizeContent(content);
  const res = await query(
    `INSERT INTO "SiteContent" ("id", "data", "updatedAt")
     VALUES ($1, $2::jsonb, now())
     ON CONFLICT ("id") DO UPDATE SET "data" = EXCLUDED."data", "updatedAt" = now()
     RETURNING "data"`,
    ["main", JSON.stringify(clean)],
  );
  return sanitizeContent(res.rows[0].data);
}

/* ---------------------------- Images ---------------------------- */

export async function insertUpload({ filename, mimeType, data }) {
  const id = `img_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;
  await query(
    'INSERT INTO "Upload" ("id", "filename", "mimeType", "data", "createdAt") VALUES ($1, $2, $3, $4, now())',
    [id, filename, mimeType, data],
  );
  return id;
}

export async function getUpload(id) {
  const res = await query('SELECT "data", "mimeType" FROM "Upload" WHERE "id" = $1', [id]);
  if (!res.rows.length) return null;
  return { data: res.rows[0].data, mimeType: res.rows[0].mimeType };
}

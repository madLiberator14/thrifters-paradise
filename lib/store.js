import { randomUUID } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";
import { neon } from "@neondatabase/serverless";

const dataDirectory = path.join(process.cwd(), "data");
let databaseUrl;
let database;
let schemaReady;

function getDatabase() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("DATABASE_URL is required for persistent production storage");
    }
    return null;
  }

  if (!database || databaseUrl !== url) {
    databaseUrl = url;
    database = neon(url);
    schemaReady = null;
  }
  return database;
}

async function ensureSchema(sql) {
  if (!schemaReady) {
    schemaReady = sql`
      CREATE TABLE IF NOT EXISTS storefront_records (
        collection text NOT NULL,
        id text NOT NULL,
        created_at timestamptz NOT NULL,
        payload jsonb NOT NULL,
        PRIMARY KEY (collection, id)
      )
    `.catch((error) => {
      schemaReady = null;
      throw error;
    });
  }
  await schemaReady;
}

async function readCollection(name) {
  const sql = getDatabase();
  if (sql) {
    await ensureSchema(sql);
    const rows = await sql`
      SELECT payload
      FROM storefront_records
      WHERE collection = ${name}
      ORDER BY created_at DESC
    `;
    return rows.map(({ payload }) => payload);
  }

  try {
    const content = await fs.readFile(path.join(dataDirectory, `${name}.json`), "utf8");
    return JSON.parse(content);
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
}

async function appendCollection(name, record) {
  const sql = getDatabase();
  if (sql) {
    await ensureSchema(sql);
    await sql`
      INSERT INTO storefront_records (collection, id, created_at, payload)
      VALUES (${name}, ${record.id}, ${record.createdAt}, ${JSON.stringify(record)}::jsonb)
    `;
    return record;
  }

  await fs.mkdir(dataDirectory, { recursive: true });
  const collection = await readCollection(name);
  const updated = [record, ...collection];
  await fs.writeFile(
    path.join(dataDirectory, `${name}.json`),
    JSON.stringify(updated, null, 2),
    "utf8"
  );
  return record;
}

export async function createOrder(order) {
  return appendCollection("orders", {
    id: `TP-${randomUUID().toUpperCase()}`,
    status: "confirmed",
    createdAt: new Date().toISOString(),
    ...order,
  });
}

export async function listOrders() {
  return readCollection("orders");
}

export async function listMessages() {
  return readCollection("messages");
}

export async function createMessage(message) {
  return appendCollection("messages", {
    id: `MSG-${randomUUID().toUpperCase()}`,
    status: "unread",
    createdAt: new Date().toISOString(),
    ...message,
  });
}

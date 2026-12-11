import { promises as fs } from "node:fs";
import path from "node:path";

const dataDirectory = path.join(process.cwd(), "data");

async function readCollection(name) {
  try {
    const content = await fs.readFile(path.join(dataDirectory, `${name}.json`), "utf8");
    return JSON.parse(content);
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
}

async function appendCollection(name, record) {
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
    id: `TP-${Date.now().toString(36).toUpperCase()}`,
    status: "confirmed",
    createdAt: new Date().toISOString(),
    ...order,
  });
}

export async function listOrders() {
  return readCollection("orders");
}

export async function createMessage(message) {
  return appendCollection("messages", {
    id: `MSG-${Date.now().toString(36).toUpperCase()}`,
    status: "unread",
    createdAt: new Date().toISOString(),
    ...message,
  });
}

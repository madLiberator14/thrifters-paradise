import { createMessage } from "@/lib/store";

export async function POST(request) {
  const body = await request.json().catch(() => null);
  if (!body) return Response.json({ error: "Invalid JSON" }, { status: 400 });

  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim();
  const message = String(body.message || "").trim();

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10) {
    return Response.json({ error: "Provide your name, a valid email, and at least 10 characters" }, { status: 400 });
  }

  const saved = await createMessage({ name, email, message });
  return Response.json(saved, { status: 201 });
}

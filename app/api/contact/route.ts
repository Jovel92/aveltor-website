import { Resend } from "resend";
import { NextResponse } from "next/server";

const invalid = () => NextResponse.json({ error: "Invalid contact information." }, { status: 400 });

export async function POST(request: Request) {
  try {
    if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) return invalid();
    const origin = request.headers.get("origin");
    if (origin && !["https://aveltorgroup.com", "https://www.aveltorgroup.com", new URL(request.url).origin].includes(origin)) return invalid();
    const reader = request.body?.getReader();
    if (!reader) return invalid();
    const decoder = new TextDecoder();
    let raw = "", size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 24000) { await reader.cancel(); return NextResponse.json({ error: "Request too large." }, { status: 413 }); }
      raw += decoder.decode(value, { stream: true });
    }
    raw += decoder.decode();
    let body;
    try { body = JSON.parse(raw); } catch { return invalid(); }
    if (!body || typeof body !== "object" || Array.isArray(body)) return invalid();
    if (typeof body.website === "string" && body.website.trim()) return NextResponse.json({ success: true });
    if (typeof body.name !== "string" || typeof body.email !== "string" || typeof body.message !== "string" || (body.phone != null && typeof body.phone !== "string")) return invalid();
    const name = body.name.trim(), email = body.email.trim(), message = body.message.trim(), phone = (body.phone ?? "").trim();
    if (!name || name.length > 100 || /[\r\n]/.test(name) || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message || message.length > 5000 || phone.length > 40 || /[\r\n]/.test(phone)) return invalid();
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: "Aveltor Group Website <website@aveltorgroup.com>",
      to: ["connect@aveltorgroup.com"],
      replyTo: email,
      subject: "New Website Inquiry",
      text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "Not provided"}\n\nMessage:\n${message}`,
    });
    if (error) return NextResponse.json({ error: "Unable to send message." }, { status: 500 });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Something went wrong." }, { status: 500 });
  }
}

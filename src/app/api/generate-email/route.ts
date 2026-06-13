// POST /api/generate-email
// Body: { kind, athlete, schoolName, coachName, extraContext? }
// Uses the Anthropic Messages API when ANTHROPIC_API_KEY is set;
// otherwise falls back to deterministic templates.

import { NextResponse } from "next/server";
import { buildPrompt, templateFallback, type EmailRequest } from "@/lib/email";

export async function POST(request: Request) {
  const req = (await request.json()) as EmailRequest;

  if (!req?.kind || !req?.schoolName || !req?.coachName) {
    return NextResponse.json(
      { error: "kind, schoolName, and coachName are required." },
      { status: 400 },
    );
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ ...templateFallback(req), source: "template" });
  }

  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-6",
        max_tokens: 800,
        messages: [{ role: "user", content: buildPrompt(req) }],
      }),
    });

    if (!res.ok) throw new Error(`Anthropic API ${res.status}`);

    const data = await res.json();
    const text: string = (data.content ?? [])
      .map((b: { type: string; text?: string }) => (b.type === "text" ? b.text : ""))
      .join("");
    const clean = text.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(clean) as { subject: string; body: string };

    return NextResponse.json({ ...parsed, source: "ai" });
  } catch (err) {
    console.error("generate-email failed, using template fallback:", err);
    return NextResponse.json({ ...templateFallback(req), source: "template" });
  }
}

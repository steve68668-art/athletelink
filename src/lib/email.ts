// AI Coach Email Generator
// Two layers:
//  1) buildPrompt(): structured prompt sent to Claude via /api/generate-email
//  2) templateFallback(): deterministic templates used when no API key is set,
//     so the feature works in demos and offline development.

import type { Athlete, EmailKind } from "@/lib/types";

export type { EmailKind };

export interface EmailRequest {
  kind: EmailKind;
  athlete: Partial<Athlete>;
  schoolName: string;
  coachName: string;
  extraContext?: string; // e.g. "visiting the US in July", camp name
}

const KIND_LABEL: Record<EmailKind, string> = {
  intro: "first recruiting introduction email",
  follow_up: "polite follow-up email (no reply to a previous intro)",
  camp_inquiry: "inquiry about attending the program's camp or ID clinic",
};

export function buildPrompt(req: EmailRequest): string {
  const a = req.athlete;
  const profileUrl = a.slug
    ? `${process.env.NEXT_PUBLIC_SITE_URL ?? "https://athletelink.com"}/player/${a.slug}`
    : "(profile link)";

  return `You are writing on behalf of an international high school student-athlete contacting a US college coach.

Write a ${KIND_LABEL[req.kind]}.

Athlete facts (use only what is provided, never invent stats):
- Name: ${a.full_name ?? "(name)"}
- Graduation year: ${a.grad_year ?? "n/a"}
- Country: ${a.country ?? "n/a"}
- Sport / position: ${a.sport ?? "n/a"} / ${a.position ?? "n/a"}
- Height/Weight: ${a.height_cm ?? "?"} cm / ${a.weight_kg ?? "?"} kg
- GPA: ${a.gpa ?? "n/a"} | SAT: ${a.sat ?? "n/a"} | DET: ${a.det ?? "n/a"}
- Key metrics: ${(a.metrics ?? []).map((m) => `${m.label} ${m.value}`).join(", ") || "n/a"}
- Highlight video: ${(a.video_links ?? [])[0]?.url ?? "n/a"}
- Profile page: ${profileUrl}

Recipient: Coach ${req.coachName}, ${req.schoolName}
${req.extraContext ? `Extra context: ${req.extraContext}` : ""}

Rules:
- Professional, concise, coach-friendly. Under 180 words.
- Subject line first, then the body.
- Lead with grad year, position, and one standout metric.
- Mention why this specific program (academics + athletics) in one sentence.
- Include the highlight video and profile links.
- Note NCAA-compliant tone: the athlete initiates contact; no demands.
- Respond ONLY with JSON: {"subject": "...", "body": "..."} — no markdown fences.`;
}

export function templateFallback(req: EmailRequest): { subject: string; body: string } {
  const a = req.athlete;
  const name = a.full_name ?? "Student-Athlete";
  const tag = [a.grad_year ? `Class of ${a.grad_year}` : null, a.position, a.sport]
    .filter(Boolean)
    .join(" • ");
  const metric = (a.metrics ?? [])[0];
  const video = (a.video_links ?? [])[0]?.url;
  const profileUrl = a.slug ? `/player/${a.slug}` : "";

  const intro = `Dear Coach ${req.coachName},

My name is ${name}, a ${a.grad_year ?? ""} graduate ${a.position ?? "player"} from ${a.country ?? "overseas"} (${tag}).${metric ? ` My current ${metric.label} is ${metric.value}.` : ""} Academically, I hold a ${a.gpa ?? "—"} GPA${a.sat ? ` and a ${a.sat} SAT` : ""}.

I am very interested in ${req.schoolName} for both its academics and your program, and I would welcome the chance to be evaluated.${video ? `\n\nHighlight video: ${video}` : ""}${profileUrl ? `\nFull recruiting profile: ${profileUrl}` : ""}

Thank you for your time, Coach.

Respectfully,
${name}${a.email ? `\n${a.email}` : ""}${a.phone ? ` | ${a.phone}` : ""}`;

  const subjects: Record<EmailKind, string> = {
    intro: `${a.grad_year ?? ""} ${a.position ?? ""} from ${a.country ?? "abroad"} — ${name}`,
    follow_up: `Following up — ${name}, ${tag}`,
    camp_inquiry: `Camp inquiry — ${name}, ${tag}`,
  };

  const bodies: Record<EmailKind, string> = {
    intro,
    follow_up: `Dear Coach ${req.coachName},

I wanted to briefly follow up on my earlier email. I remain very interested in ${req.schoolName} and have continued training and competing since I last wrote.${metric ? ` My latest ${metric.label} is ${metric.value}.` : ""}

If there is any additional information or film I can provide, I would be glad to send it.${video ? `\n\nHighlight video: ${video}` : ""}

Thank you for your time.

Respectfully,
${name}`,
    camp_inquiry: `Dear Coach ${req.coachName},

I am ${name}, ${tag} from ${a.country ?? "overseas"}. I am planning to be in the US and would love to attend your camp or ID clinic to be evaluated in person.

Could you share upcoming camp dates and registration details for international athletes?${video ? `\n\nIn the meantime, here is my film: ${video}` : ""}

Thank you, Coach.

Respectfully,
${name}`,
  };

  return { subject: subjects[req.kind].replace(/\s+/g, " ").trim(), body: bodies[req.kind] };
}

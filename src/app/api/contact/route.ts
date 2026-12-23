import { CONTACT_EMAIL } from "@/lib/site";

// Sends a website request to Ivan as an ordinary plain-text email (no form layout), via Resend.
const FROM = "Website Second Shot Media <website@secondshotmedia.nl>";

const LIMITS = { email: 254, subject: 150, message: 5000, source: 150 } as const;
type Field = keyof typeof LIMITS;

const fail = (status: number) => Response.json({ success: false }, { status });

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return fail(400);
  }
  if (!body || typeof body !== "object") return fail(400);

  // Honeypot: only bots tick this hidden box.
  if (body.botcheck) return fail(400);

  const read = (name: Field) => (typeof body[name] === "string" ? body[name].trim() : "");
  const email = read("email");
  const subject = read("subject").replace(/\s+/g, " ");
  const message = read("message");
  const source = read("source").replace(/\s+/g, " ");

  const tooLong = (Object.keys(LIMITS) as Field[]).some((name) => read(name).length > LIMITS[name]);
  if (!subject || !message || tooLong || !/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(email)) return fail(400);

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Contactformulier: RESEND_API_KEY ontbreekt");
    return fail(500);
  }

  const text = [message, "", email, ...(source ? [`Gevonden via: ${source}`] : [])].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: FROM, to: [CONTACT_EMAIL], reply_to: email, subject, text }),
    });
    if (!response.ok) {
      console.error("Contactformulier: Resend gaf", response.status, await response.text());
      return fail(502);
    }
  } catch (error) {
    console.error("Contactformulier: Resend niet bereikbaar", error);
    return fail(502);
  }

  return Response.json({ success: true });
}

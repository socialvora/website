const limits = {
  name: 120,
  email: 254,
  company: 160,
  website: 500,
  phone: 40,
  goal: 40,
  message: 3000,
} as const;

const goals = ["SEO", "GEO / AEO", "Paid Media", "Social Media", "Full Service"];
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export async function POST(request: Request) {
  const url = process.env.LEADS_WEBHOOK_URL;
  const secret = process.env.LEADS_WEBHOOK_SECRET;

  if (!url || !secret) {
    console.error("Contact webhook settings are missing.");
    return Response.json({ error: "Contact service unavailable." }, { status: 503 });
  }

  const form = await request.formData().catch(() => null);
  if (!form) {
    return Response.json({ error: "Invalid form." }, { status: 400 });
  }

  const submissionId = form.get("submissionId");
  if (typeof submissionId !== "string" || !uuid.test(submissionId)) {
    return Response.json({ error: "Invalid submission ID." }, { status: 400 });
  }

  const lead = {
    name: "", email: "", company: "", website: "",
    phone: "", goal: "", message: "",
  };

  for (const field of Object.keys(limits) as (keyof typeof limits)[]) {
    const value = form.get(field);
    lead[field] = typeof value === "string" ? value.trim() : "";

    if (lead[field].length > limits[field]) {
      return Response.json({ error: "A field is too long." }, { status: 400 });
    }
  }

  if (
    !lead.name ||
    !/^[^\s,<>@]+@[^\s,<>@]+\.[^\s,<>@]+$/.test(lead.email) ||
    !goals.includes(lead.goal)
  ) {
    return Response.json({ error: "Check your form details." }, { status: 400 });
  }

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...lead, submissionId, secret }),
      signal: AbortSignal.timeout(20000),
    });

    if (response.ok) {
      const result = await response.json();
      if (result.ok === true) return Response.json({ ok: true });
    }

    console.error("Apps Script did not confirm the lead save.", response.status);
  } catch {
    console.error("The lead webhook timed out or returned an unreadable response.");
  }

  return Response.json({ error: "Could not confirm the enquiry." }, { status: 502 });
}
import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "https://www.fjxstudio.com",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const json = (body: Record<string, unknown>, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed." }, 405);
  try {
    const body = await req.json();
    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim();
    const country = String(body.country ?? "").trim();
    const subject = String(body.subject ?? "").trim();
    const message = String(body.message ?? "").trim();
    if (String(body.company_website ?? "").trim()) return json({ ok: true });
    if (!name || name.length > 100 || !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email) || email.length > 254 ||
      !country || country.length > 100 || !subject || subject.length > 140 || message.length < 10 || message.length > 4000) {
      return json({ error: "Please complete all fields with valid details." }, 400);
    }
    const apiKey = Deno.env.get("RESEND_API_KEY");
    const from = Deno.env.get("FJX_FROM_EMAIL");
    if (!apiKey || !from) return json({ error: "The inquiry email service is not configured. Please email sales@fjxstudio.com directly." }, 503);
    const sent = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from, to: ["sales@fjxstudio.com"], reply_to: email,
        subject: `Website inquiry: ${subject}`,
        text: `Name: ${name}\\nEmail: ${email}\\nCountry: ${country}\\nSubject: ${subject}\\n\\nMessage:\\n${message}\\n\\nPage: ${String(body.page_url ?? "FJX Studio website").slice(0, 500)}`,
      }),
    });
    if (!sent.ok) return json({ error: "We could not send your inquiry. Please email sales@fjxstudio.com." }, 502);
    return json({ ok: true, message: "Thank you. Your inquiry has been sent to FJX Studio." });
  } catch {
    return json({ error: "Unable to submit your inquiry. Please try again or email sales@fjxstudio.com." }, 400);
  }
});

import { corsHeaders } from "../_shared/cors.ts";

const responseHeaders = {
  ...corsHeaders,
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Content-Type": "application/json",
};

const inquiryDefinitions = {
  contact: {
    title: "Website contact",
    fields: ["name", "email", "message"],
    required: ["name", "email", "message"],
  },
  mobile_app_quote: {
    title: "Mobile app quote request",
    fields: ["name", "email", "company", "platforms", "description", "budget", "timeline"],
    required: ["name", "email", "platforms", "description", "budget", "timeline"],
  },
  enterprise_consultation: {
    title: "Enterprise consultation request",
    fields: ["name", "email", "phone", "company", "date", "time", "projectType", "message"],
    required: ["name", "email", "phone", "company", "date", "time", "projectType", "message"],
  },
  iot_project_inquiry: {
    title: "IoT project inquiry",
    fields: ["name", "email", "phone", "company", "projectType", "budget", "timeline", "preferredDate", "message"],
    required: ["name", "email", "phone", "projectType", "budget", "timeline", "preferredDate", "message"],
  },
  web_application_quote: {
    title: "Web application quote request",
    fields: ["name", "email", "company", "description", "budget", "timeline"],
    required: ["name", "email", "description", "budget", "timeline"],
  },
} as const;

type InquiryType = keyof typeof inquiryDefinitions;

const fieldLabels: Record<string, string> = {
  name: "Name",
  email: "Email",
  phone: "Phone",
  company: "Company",
  message: "Message",
  platforms: "Target platforms",
  description: "Project description",
  budget: "Estimated budget",
  timeline: "Timeline",
  date: "Preferred date",
  time: "Preferred time",
  projectType: "Project type",
  preferredDate: "Preferred discussion date",
};

const jsonResponse = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), { status, headers: responseHeaders });

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const isInquiryType = (value: unknown): value is InquiryType =>
  typeof value === "string" && Object.prototype.hasOwnProperty.call(inquiryDefinitions, value);

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { status: 204, headers: responseHeaders });
  }
  if (req.method !== "POST") {
    return jsonResponse(405, { error: "Method not allowed." });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return jsonResponse(400, { error: "Request body must be valid JSON." });
  }

  if (!isRecord(body) || !isInquiryType(body.formType) || !isRecord(body.data)) {
    return jsonResponse(400, { error: "A supported inquiry type and form data are required." });
  }
  if (new TextEncoder().encode(JSON.stringify(body)).byteLength > 20_000) {
    return jsonResponse(413, { error: "The submitted form is too large." });
  }

  const formType = body.formType;
  const definition = inquiryDefinitions[formType];
  const submittedData = body.data;
  const normalizedData: Record<string, string> = {};

  for (const field of definition.fields) {
    const rawValue = submittedData[field];
    if (rawValue === undefined) {
      if ((definition.required as readonly string[]).includes(field)) {
        return jsonResponse(400, { error: `The ${fieldLabels[field]} field is required.` });
      }
      continue;
    }
    if (typeof rawValue !== "string") {
      return jsonResponse(400, { error: `The ${fieldLabels[field]} field must be text.` });
    }

    const value = rawValue.trim();
    const maximumLength = field === "message" || field === "description"
      ? 5000
      : field === "email"
        ? 254
        : 500;
    if (value.length > maximumLength) {
      return jsonResponse(400, { error: `The ${fieldLabels[field]} field is too long.` });
    }
    if (!value && (definition.required as readonly string[]).includes(field)) {
      return jsonResponse(400, { error: `The ${fieldLabels[field]} field is required.` });
    }
    if (field === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      return jsonResponse(400, { error: "Enter a valid email address." });
    }
    normalizedData[field] = value;
  }

  const name = normalizedData.name;
  if (name.length < 2) {
    return jsonResponse(400, { error: "Name must be at least 2 characters." });
  }

  const apiKey = Deno.env.get("RESEND_API_KEY");
  const from = Deno.env.get("RESEND_FROM_EMAIL");
  if (!apiKey || !from) {
    console.error("Inquiry email is not configured. Set RESEND_API_KEY and RESEND_FROM_EMAIL.");
    return jsonResponse(503, { error: "The enquiry service is temporarily unavailable. Please email info@fixmation.online." });
  }

  const rows = Object.entries(normalizedData).map(([field, value]) => {
    const label = fieldLabels[field] ?? field;
    const escapedValue = escapeHtml(value).replace(/\r?\n/g, "<br>");
    return `<tr><th align="left" style="padding:8px;border-bottom:1px solid #e5e7eb">${escapeHtml(label)}</th><td style="padding:8px;border-bottom:1px solid #e5e7eb">${escapedValue}</td></tr>`;
  }).join("");
  const text = Object.entries(normalizedData)
    .map(([field, value]) => `${fieldLabels[field] ?? field}: ${value}`)
    .join("\n");

  try {
    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: ["info@fixmation.online"],
        reply_to: normalizedData.email,
        subject: `[Fixmation website] ${definition.title}`,
        text,
        html: `<div style="font-family:Arial,sans-serif;color:#111827"><h2>${escapeHtml(definition.title)}</h2><table style="border-collapse:collapse;width:100%">${rows}</table><p style="color:#6b7280;font-size:12px">Submitted through fixmation.online</p></div>`,
      }),
    });

    if (!emailResponse.ok) {
      const providerError = await emailResponse.text();
      console.error("Resend rejected an inquiry email.", {
        status: emailResponse.status,
        response: providerError.slice(0, 500),
      });
      return jsonResponse(502, { error: "We could not deliver your request right now. Please try again or email info@fixmation.online." });
    }

    return jsonResponse(200, { success: true });
  } catch (error: unknown) {
    console.error("Inquiry email delivery failed.", error);
    return jsonResponse(502, { error: "We could not deliver your request right now. Please try again or email info@fixmation.online." });
  }
});

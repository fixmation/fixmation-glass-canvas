import { Link } from "react-router-dom";
import Header from "@/components/Header";

type PolicyKey = "privacy" | "terms" | "payment" | "refund";

type PolicyContent = {
  title: string;
  summary: string;
  sections: { heading: string; paragraphs: string[] }[];
};

const policies: Record<PolicyKey, PolicyContent> = {
  privacy: {
    title: "Privacy Policy",
    summary:
      "This notice explains how Fixmation (Pvt) Ltd collects, uses, shares, retains, and protects personal information when you use our website or contact us.",
    sections: [
      {
        heading: "Information you provide",
        paragraphs: [
          "The contact form requests your name, email address, and message. Account registration and sign-in may process your email address, password, authentication identifiers, and session information.",
          "Do not submit payment-card data, passwords, government identification, or other sensitive information through a general website form.",
        ],
      },
      {
        heading: "How information is used",
        paragraphs: [
          "We use personal information to provide account and website features, respond to enquiries, deliver agreed services, maintain records, prevent misuse, and meet legal or regulatory obligations.",
        ],
      },
      {
        heading: "Service providers and embedded content",
        paragraphs: [
          "Supabase provides authentication and the website form endpoint. When you submit a contact, quote, consultation, or project inquiry, the details you enter are sent to Fixmation at info@fixmation.online through Resend, our email delivery provider. Google Maps and Google Fonts may receive technical information such as your IP address and browser details when your device requests them.",
          "Our public business domain is fixmation.online. Contact for privacy and account requests is info@fixmation.online.",
        ],
      },
      {
        heading: "Browser storage and retention",
        paragraphs: [
          "The site stores your display-theme preference and the authentication service may store session information in browser storage. If analytics, advertising, or additional cookies are introduced, this notice will be updated before their activation.",
        ],
      },
      {
        heading: "Your choices and contacting us",
        paragraphs: [
          "You may request access, correction, deletion, restriction, or a copy of personal information by emailing info@fixmation.online. If you use an account, you may also request account deletion through the company contact address. We will verify the request and respond within any applicable legal timeframe.",
        ],
      },
      {
        heading: "Updates",
        paragraphs: [
          "We review and update this notice when services or data practices materially change. Changes will be published on this page with a revised effective date.",
        ],
      },
    ],
  },
  terms: {
    title: "Terms of Use",
    summary:
      "These terms cover general use of the Fixmation website. Project-specific commitments are governed by a separate written quotation or agreement.",
    sections: [
      {
        heading: "Using this website",
        paragraphs: [
          "You may use this website to learn about Fixmation's services and contact the company. Use it lawfully, do not attempt to disrupt or gain unauthorized access to its systems, and do not submit information you are not entitled to share.",
          "Website content is general information. Product descriptions, sample prices, and service details may change and should be confirmed with Fixmation before you rely on them.",
        ],
      },
      {
        heading: "Quotes and project agreements",
        paragraphs: [
          "Sending an enquiry does not by itself create a service contract or guarantee that a project will be accepted. Project scope, deliverables, timelines, fees, ownership, support, and acceptance criteria should be agreed in a written quotation or contract signed by the relevant parties.",
        ],
      },
      {
        heading: "Intellectual property",
        paragraphs: [
          "Unless stated otherwise, the website's text, branding, and design are owned by or used with permission by Fixmation. You may not reproduce or commercially exploit website materials without prior permission, except where applicable law allows.",
        ],
      },
      {
        heading: "Availability and third-party services",
        paragraphs: [
          "The website and external services may be changed, interrupted, or unavailable. Third-party services and links are governed by their own terms and privacy notices; Fixmation should identify any service-specific terms that apply to customer projects.",
        ],
      },
      {
        heading: "Liability and governing terms",
        paragraphs: [
          "To the maximum extent permitted by law, Fixmation is not responsible for indirect or consequential loss arising from use of the website or a third-party service. These terms do not exclude rights that cannot lawfully be excluded.",
          "Governing law and dispute resolution for a project are those stated in the applicable written agreement. Otherwise, applicable law in Sri Lanka may apply.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: [
          "Questions about these terms can be sent to info@fixmation.online. These website terms do not replace a project-specific agreement.",
        ],
      },
    ],
  },
  payment: {
    title: "Payment Policy",
    summary:
      "This policy explains how payments for services and products offered by Fixmation are confirmed. The website does not currently process card or checkout payments.",
    sections: [
      {
        heading: "Website payments",
        paragraphs: [
          "No payment is collected through this website at present. Listings and displayed totals are informational unless a written quotation or invoice identifies otherwise.",
        ],
      },
      {
        heading: "Project fees and payment schedules",
        paragraphs: [
          "For software, hardware, installation, or other services, the applicable fee, currency, payment method, deposit, milestones, due dates, and any expenses should be stated in a written quotation or contract and confirmed by both parties before work begins.",
        ],
      },
      {
        heading: "Invoices and payment confirmation",
        paragraphs: [
          "Use only payment instructions provided on a verified quotation or invoice from Fixmation. If bank details or payment instructions change, confirm them with the company through a known contact channel before sending funds. A payment is considered received only when confirmed by the company.",
        ],
      },
      {
        heading: "Cancellations, refunds, and disputes",
        paragraphs: [
          "Cancellations, refunds, chargebacks, and custom-delivery exceptions are governed by the Refund Policy and the applicable written quotation or sales agreement.",
          "No refund is guaranteed until Fixmation confirms eligibility and processes the return or refund under the applicable terms.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: [
          "For a payment or invoice question, contact info@fixmation.online and include the relevant quote or invoice reference. Do not send full card numbers, security codes, passwords, or other payment credentials by email or through a website enquiry form.",
        ],
      },
    ],
  },
  refund: {
    title: "Refund Policy",
    summary:
      "This policy defines the refund request process for eligible Fixmation products and services.",
    sections: [
      {
        heading: "Before purchase",
        paragraphs: [
          "Confirm scope, deliverables, price, currency, taxes, delivery method, project timing, and any non-refundable work in the written quotation or invoice before paying.",
          "For digital work, software customisation, training, installation, booking fees, third-party licences, and completed custom work, any applicable refund, rescheduling, or cancellation terms must be stated in the relevant agreement.",
        ],
      },
      {
        heading: "Request process",
        paragraphs: [
          "Submit a refund request to info@fixmation.online within the period stated in your invoice or quotation, including the invoice number, purchase date, customer details, item or service, and reason.",
          "We may require the original payment evidence and information necessary to verify the transaction. Do not send card numbers, CVV codes, passwords, or other sensitive payment credentials.",
        ],
      },
      {
        heading: "Review and eligibility",
        paragraphs: [
          "Refund eligibility is assessed on the agreed contract, the nature of the product or service, any work already performed or delivered, applicable consumer law, and third-party supplier or licensing restrictions.",
          "If approved, the refund is returned to the original payment method or by an alternative method agreed with the customer, less only authorised deductions. Processing times vary by payment provider and bank.",
        ],
      },
      {
        heading: "Disputes",
        paragraphs: [
          "We encourage customers to contact Fixmation before initiating a chargeback so an incorrect or incomplete payment record can be resolved promptly.",
        ],
      },
    ],
  },
};

type PolicyPageProps = {
  policy: PolicyKey;
};

const PolicyPage = ({ policy }: PolicyPageProps) => {
  const content = policies[policy];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50/80 to-purple-100/60 text-slate-900 dark:from-slate-900 dark:via-purple-900/50 dark:to-indigo-950 dark:text-slate-100">
      <Header />
      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
        <div className="glass rounded-3xl border border-white/40 p-6 shadow-xl sm:p-10 lg:p-12 dark:border-white/10">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-blue-700 dark:text-blue-300">
            Company policies
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
            {content.title}
          </h1>
          <p className="mt-4 max-w-3xl leading-7 text-slate-700 dark:text-slate-300">{content.summary}</p>

          <aside className="mt-7 rounded-xl border border-amber-300/70 bg-amber-100/60 p-4 text-sm leading-6 text-amber-950 dark:border-amber-200/20 dark:bg-amber-200/10 dark:text-amber-100">
            This policy should be reviewed by qualified legal counsel for each jurisdiction and transaction where Fixmation operates. Platform-specific submission rules may require additional disclosures.
          </aside>

          <div className="mt-7 space-y-1 text-sm text-slate-500 dark:text-slate-400">
            <p>Effective date: 14 December 2026</p>
            <p>Fixmation (Pvt) Ltd. — Reg No: PV00380185 — D&amp;B D-U-N-S: 33-715-0934</p>
            <p>190 Mannar Road, Puttalam 61300, Northwestern Province, Sri Lanka</p>
          </div>

          <div className="mt-8 space-y-8">
            {content.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-lg font-semibold text-slate-950 dark:text-white">{section.heading}</h2>
                <div className="mt-2 space-y-3">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="leading-7 text-slate-700 dark:text-slate-300">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <div className="mt-10 border-t border-white/40 pt-6 dark:border-white/10">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              Contact Fixmation
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PolicyPage;

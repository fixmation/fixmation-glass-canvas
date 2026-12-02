import { Link } from "react-router-dom";
import Header from "@/components/Header";

type PolicyKey = "privacy" | "terms" | "payment";

type PolicyContent = {
  title: string;
  summary: string;
  sections: { heading: string; paragraphs: string[] }[];
};

const policies: Record<PolicyKey, PolicyContent> = {
  privacy: {
    title: "Privacy Policy",
    summary:
      "This draft explains what information this website currently requests and the points Fixmation should confirm before publishing a final privacy notice.",
    sections: [
      {
        heading: "Information you provide",
        paragraphs: [
          "The contact form asks for your name, email address, and message. The website also offers account registration and sign-in using an email address and password through Supabase authentication.",
          "Project enquiry and quote forms currently provide an on-screen demo response and do not send submissions to a company service. Do not include sensitive or confidential information in website forms.",
        ],
      },
      {
        heading: "How information is used",
        paragraphs: [
          "Information may be used to operate account features, respond to contact requests, maintain the website, and protect its services. The current contact endpoint records submitted details in its service logs; the process for reviewing, retaining, and responding to those requests must be confirmed by Fixmation before this draft is treated as final.",
        ],
      },
      {
        heading: "Service providers and embedded content",
        paragraphs: [
          "Supabase provides the authentication service and contact form endpoint. The contact page embeds a Google Map, and the website loads fonts from Google Fonts. Those providers may receive technical information such as your IP address and browser details when your device requests their services. Confirm the providers, hosting locations, and applicable terms used by the production website.",
        ],
      },
      {
        heading: "Browser storage and retention",
        paragraphs: [
          "The site stores your display-theme preference in local browser storage, and the authentication service may store session information there. This codebase does not show an advertising or analytics tag. Fixmation should confirm production storage and logging behavior, set retention periods, and describe any additional cookies or analytics before publication.",
        ],
      },
      {
        heading: "Your choices and contacting us",
        paragraphs: [
          "You can choose not to submit information through the website. For a request about personal information, contact info@fixmation.online. The process for access, correction, deletion, complaints, and any applicable legal rights should be confirmed for the jurisdictions in which the company operates.",
        ],
      },
      {
        heading: "Updates",
        paragraphs: [
          "This notice may be updated when website features or data practices change. The final notice should include its effective date and a way to identify material changes.",
        ],
      },
    ],
  },
  terms: {
    title: "Terms of Use",
    summary:
      "These starter terms cover general use of the Fixmation website. Project-specific commitments should be set out in a separate written agreement.",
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
          "Nothing in these starter terms limits a right or remedy that cannot lawfully be limited. Applicable law, dispute resolution, warranties, and any liability limits must be reviewed and finalized by Fixmation's legal adviser for the relevant transactions and jurisdictions.",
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
      "The current website does not provide a working checkout or online payment flow. This starter policy explains how payment details should be confirmed for a project or product enquiry.",
    sections: [
      {
        heading: "Website payments",
        paragraphs: [
          "No payment is collected through this website at present. Product-kit listings are informational and the displayed cart controls do not submit an order. Confirm availability, final price, currency, taxes, and delivery arrangements directly with Fixmation before placing an order.",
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
          "The website does not currently set product return, cancellation, refund, or chargeback rules. These terms must be confirmed in the applicable quotation or sales agreement and reviewed against relevant consumer and payment laws before this policy is published as final.",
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
            Starter draft - Fixmation should confirm its business practices and have this policy reviewed by a qualified legal adviser before relying on or publishing it as final.
          </aside>

          <p className="mt-7 text-sm text-slate-500 dark:text-slate-400">Draft prepared: 27 November 2026</p>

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

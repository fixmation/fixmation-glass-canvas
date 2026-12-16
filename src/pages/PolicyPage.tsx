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
      "This Privacy Policy describes how Fixmation (Pvt) Ltd handles personal information when you visit our website, create an account, or enquire about our products and services.",
    sections: [
      {
        heading: "Who we are and who this policy covers",
        paragraphs: [
          "Fixmation (Pvt) Ltd. is a Sri Lankan company. For privacy questions or requests, contact info@fixmation.online or write to 190 Mannar Road, Puttalam 61300, Northwestern Province, Sri Lanka. This policy applies to information collected through fixmation.online and its public enquiry and account features.",
          "This policy does not replace a project agreement, product-specific notice, or the privacy notice of a third-party service you choose to use.",
        ],
      },
      {
        heading: "Information we collect",
        paragraphs: [
          "When you submit a contact, consultation, mobile-app, web-application, or IoT enquiry, we collect the information requested in that form. Depending on the form, this may include your name, email address, telephone number, company, project description, requested dates or times, estimated budget, and timeline.",
          "If you register or sign in, our authentication provider processes your email address, password credentials, account identifiers, and session data. The website does not receive or store your plain-text password.",
          "Our hosting, authentication, and security services may process technical data needed to deliver and protect the website, such as IP address, browser and device information, request timestamps, and diagnostic logs. The website also loads Google Fonts and may display Google Maps content; those services can receive technical data from your browser when loaded.",
          "Do not send payment-card details, security codes, account passwords, government identifiers, or sensitive personal information in a general enquiry form or ordinary email.",
        ],
      },
      {
        heading: "How we use information",
        paragraphs: [
          "We use information to respond to enquiries, prepare and administer quotations, provide requested services, manage accounts, communicate about a project, maintain business and transaction records, protect the website, investigate misuse, and meet legal obligations.",
          "We do not use enquiry details for unrelated promotional email campaigns. If we introduce marketing communications, we will provide an appropriate choice and update this policy.",
        ],
      },
      {
        heading: "How information is shared",
        paragraphs: [
          "Form submissions are processed through Supabase and delivered to Fixmation at info@fixmation.online using Resend. Supabase also provides the website's authentication and database services. We may share information with hosting, communications, professional, or other service providers only as needed to operate the website, deliver a requested service, or support our business.",
          "Google Fonts and Google Maps are third-party services. If your browser loads those resources, Google may process technical information under Google's own terms and privacy notice. We do not control the independent privacy practices of third parties.",
          "We may disclose information where reasonably necessary to comply with law, respond to valid legal process, protect people or property, prevent fraud or abuse, or establish or defend legal claims. We do not sell personal information.",
        ],
      },
      {
        heading: "International processing",
        paragraphs: [
          "Our service providers may process information in countries other than the country where you are located. Where required by applicable law, we take steps intended to provide an appropriate level of protection for such transfers.",
        ],
      },
      {
        heading: "Retention and security",
        paragraphs: [
          "We keep personal information only for as long as reasonably necessary for the purposes described in this policy, including responding to you, performing an agreement, maintaining business records, resolving disputes, and meeting legal requirements. Retention periods depend on the type of information and the reason it was collected.",
          "We use access controls and other administrative and technical safeguards appropriate to the information we handle. No website, email transmission, or storage system can be guaranteed completely secure; please use care when sending information online.",
        ],
      },
      {
        heading: "Your choices and privacy requests",
        paragraphs: [
          "Depending on where you live and the law that applies, you may be entitled to request access to, correction of, deletion of, or a copy of your personal information, or to object to or restrict certain processing. You may also ask us to close an account. We may need to verify your identity and may retain information where the law requires or permits it.",
          "Email privacy requests to info@fixmation.online and describe the information or account concerned. We will respond within the time required by applicable law. You may also have the right to contact the relevant data-protection authority.",
        ],
      },
      {
        heading: "Children",
        paragraphs: [
          "Our website is intended for businesses and general audiences, not for children to create accounts or submit personal information. If you believe a child has provided personal information to us, contact info@fixmation.online so we can review the request.",
        ],
      },
      {
        heading: "Changes to this policy",
        paragraphs: [
          "We may update this policy when our services, technology, or legal obligations change. The revised version and effective date will be posted on this page.",
        ],
      },
    ],
  },
  terms: {
    title: "Terms of Use",
    summary:
      "These Terms of Use govern access to fixmation.online. A separate written quotation, order, or signed agreement governs any product purchase or project engagement where it sets out more specific terms.",
    sections: [
      {
        heading: "Acceptance and permitted use",
        paragraphs: [
          "By using this website, you agree to these terms. You may use it to learn about Fixmation and make legitimate enquiries. You must comply with applicable law and must not interfere with the website, attempt unauthorized access, introduce malicious code, misuse forms, or submit content you do not have the right to provide.",
          "You are responsible for the accuracy of information you submit and for keeping your account credentials confidential. Notify us promptly at info@fixmation.online if you suspect unauthorized use of your account.",
        ],
      },
      {
        heading: "Website information and enquiries",
        paragraphs: [
          "Website descriptions are provided for general information and may change. Unless a published offer expressly says otherwise, a service description or enquiry form is not an offer to enter a contract. Submitting an enquiry does not guarantee acceptance, availability, a particular result, or a project start date.",
          "A quotation is valid for the period stated in it. The parties become bound to a project or purchase only when they accept the applicable written quotation, order, or agreement in the manner stated in that document.",
        ],
      },
      {
        heading: "Project scope, fees, and customer responsibilities",
        paragraphs: [
          "The applicable written agreement should identify the scope, deliverables, milestones, schedule, fees, currency, taxes, payment terms, acceptance process, change requests, support, and any third-party costs. Work outside the agreed scope may require a written change and additional fees.",
          "You must provide accurate requirements, timely decisions, necessary access, content, approvals, and cooperation. Delays caused by missing information, approvals, or access may affect delivery dates and costs as provided in the project agreement.",
        ],
      },
      {
        heading: "Intellectual property",
        paragraphs: [
          "The website and its content, branding, graphics, and software are owned by Fixmation or its licensors and are protected by applicable intellectual-property laws. You may view and use the website for its intended purpose, but may not copy, modify, distribute, or commercially exploit its content without permission, except where the law permits.",
          "Ownership and licensing of project deliverables, customer materials, pre-existing tools, open-source components, and third-party products are governed by the applicable project agreement and the relevant third-party licences. Unless that agreement expressly transfers rights, Fixmation retains rights in its pre-existing materials and reusable tools.",
        ],
      },
      {
        heading: "Confidentiality and customer materials",
        paragraphs: [
          "Do not submit confidential or sensitive material through a public enquiry form unless it is necessary and you are authorized to share it. Any confidentiality obligations for a project should be agreed in writing. You retain responsibility for ensuring that materials you provide may lawfully be used for the requested work.",
        ],
      },
      {
        heading: "Third-party services and availability",
        paragraphs: [
          "The website may link to or rely on third-party websites, software, hosting, or other services. Those services are governed by their own terms, and Fixmation is not responsible for independent third-party content or services.",
          "We may update, suspend, or discontinue website features. We do not guarantee uninterrupted or error-free access. Project service levels, maintenance, support, and warranties apply only when stated in the applicable written agreement.",
        ],
      },
      {
        heading: "Disclaimers and liability",
        paragraphs: [
          "The website is provided on an \"as available\" basis. To the extent permitted by law, Fixmation disclaims warranties that cannot be established from the website information alone. Nothing in these terms excludes a warranty or right that applicable law does not allow us to exclude.",
          "To the extent permitted by law, Fixmation is not liable for indirect, incidental, special, or consequential loss arising from use of the website. Liability for a purchased product or contracted service is governed by the applicable written agreement and mandatory legal rights.",
        ],
      },
      {
        heading: "Suspension, changes, and governing law",
        paragraphs: [
          "We may restrict or suspend access where reasonably necessary to protect the website, users, or our systems, investigate suspected misuse, or comply with law. We may revise these terms by posting an updated version and effective date. Continued use after the revised terms take effect constitutes acceptance to the extent permitted by law.",
          "These website terms are governed by the laws of Sri Lanka, subject to any mandatory consumer-protection laws that apply to you. Project-specific dispute-resolution terms, if agreed in writing, apply to that project.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: [
          "Questions about these terms can be sent to info@fixmation.online or mailed to Fixmation (Pvt) Ltd., 190 Mannar Road, Puttalam 61300, Northwestern Province, Sri Lanka.",
        ],
      },
    ],
  },
  payment: {
    title: "Payment Policy",
    summary:
      "This policy explains how Fixmation quotes, invoices, and confirms payments for products and services. The website currently provides enquiry forms and does not itself collect card payments or operate an online checkout.",
    sections: [
      {
        heading: "Current payment methods",
        paragraphs: [
          "Do not enter payment details into website enquiry forms. At present, payment instructions are provided through a written quotation or invoice. Only use payment methods and account details shown on a verified document issued by Fixmation.",
          "If an online checkout or external payment provider is introduced, the checkout will identify the applicable product, amount, currency, billing frequency (if recurring), taxes, and provider terms before you authorize payment. This policy will be updated to describe the live payment flow.",
        ],
      },
      {
        heading: "Quotes, prices, and taxes",
        paragraphs: [
          "Unless an offer states otherwise, service pricing is confirmed in a written quotation after the requested scope has been reviewed. The quotation or order should state the price, currency, applicable taxes or duties, included work or items, any exclusions, and its validity period.",
          "A project quotation may specify an advance payment, milestone payments, recurring charges, approved expenses, or other instalments. No additional fee or scope change is payable unless it has been disclosed and agreed in writing or is otherwise required by law.",
        ],
      },
      {
        heading: "Invoices, due dates, and payment confirmation",
        paragraphs: [
          "Invoices identify the amount due, currency, reference, payment instructions, and due date. A payment is treated as received when it has cleared into the designated account or the payment provider confirms it, as applicable. We will provide or confirm a receipt or payment record where appropriate.",
          "To reduce payment fraud, independently verify any unexpected change to bank details or payment instructions using a contact method already known to you. Do not rely solely on a reply to an email requesting a change of account.",
        ],
      },
      {
        heading: "Late or disputed payments",
        paragraphs: [
          "If you believe an invoice is incorrect, contact info@fixmation.online with the invoice reference and details before the due date where reasonably possible. Any late-payment charges or work pauses apply only where stated in the written agreement and permitted by law.",
          "For a card or online payment made through a third-party provider, that provider may also apply its payment, dispute, and processing rules. Contact Fixmation promptly if a charge is not recognized.",
        ],
      },
      {
        heading: "Cancellations and refunds",
        paragraphs: [
          "Cancellations, returns, and refunds are handled under the Refund Policy, the applicable written quotation or order, and any mandatory rights under applicable law. A project agreement may set out cancellation charges or payment for work completed up to cancellation.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: [
          "For a payment or invoice question, contact info@fixmation.online and include the relevant invoice or quotation reference. Never send full card numbers, security codes, passwords, or payment credentials by email.",
        ],
      },
    ],
  },
  refund: {
    title: "Refund Policy",
    summary:
      "This policy explains how Fixmation reviews cancellation, return, and refund requests for products and services. Your written quotation, order, or project agreement may provide additional product- or service-specific terms.",
    sections: [
      {
        heading: "Before you place an order",
        paragraphs: [
          "Review the description, scope, deliverables, price, currency, taxes or duties, delivery method, schedule, and cancellation terms in the quotation, order, or checkout before payment. Ask us to clarify anything that is unclear before you authorize a payment.",
          "Any charge that is non-refundable, including a disclosed booking fee, third-party licence cost, or completed milestone, must be identified in the applicable terms before you pay and remains subject to mandatory rights under applicable law.",
        ],
      },
      {
        heading: "Services and custom work",
        paragraphs: [
          "For a project or custom service, cancellation and refund amounts depend on the signed agreement, the stage of work, deliverables already provided, approved expenses, and any applicable law. We may deduct only amounts that were agreed or are otherwise legally recoverable. Work completed or accepted before cancellation may remain payable as stated in the agreement.",
          "If Fixmation cannot deliver an agreed material part of a service, contact us so we can review the issue and the remedies available under the agreement and applicable law.",
        ],
      },
      {
        heading: "Physical products and digital items",
        paragraphs: [
          "For physical products, contact us before returning an item and keep it in the condition required by the applicable order terms. Return shipping, inspection, replacement, and refund arrangements will be explained for that order. This policy does not limit remedies for defective, damaged, or incorrectly supplied goods that are available under applicable law.",
          "For digital products, software, licences, or subscriptions, the product or checkout terms will state any cancellation or refund conditions. Where access or delivery has begun, eligibility may depend on the product terms and applicable law; statutory rights are not waived by this policy.",
        ],
      },
      {
        heading: "How to request a refund",
        paragraphs: [
          "Email info@fixmation.online with the order, invoice, or project reference; the purchase date; the product or service; the amount and currency; and the reason for the request. Include relevant correspondence or proof of payment if available. Do not include full card numbers, CVV codes, passwords, or other payment credentials.",
          "We will review the request against the applicable order terms and law and contact you if more information is needed. If a refund is approved, it will normally be sent to the original payment method where available. Payment-provider and bank processing times are outside our control.",
        ],
      },
      {
        heading: "Payment disputes and statutory rights",
        paragraphs: [
          "If you have a concern about a charge, please contact Fixmation so we can investigate and try to resolve it. You remain free to use any dispute or consumer-protection rights available to you under applicable law or the payment provider's rules.",
          "Nothing in this policy removes a right to a refund, repair, replacement, cancellation, or other remedy that cannot lawfully be excluded.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: [
          "Refund and cancellation requests: info@fixmation.online. Please include your order or invoice reference so we can identify the transaction.",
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

          <div className="mt-7 space-y-1 text-sm text-slate-500 dark:text-slate-400">
            <p>Effective date: 16 December 2026</p>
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

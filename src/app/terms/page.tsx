import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service â€” Edatix",
  description: "Terms of service for Edatix e-commerce data and operations services.",
};

export default function TermsPage() {
  return (
    <div className="bg-white py-16 md:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-orange-500 text-sm font-semibold uppercase tracking-widest mb-2">Legal</p>
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Terms of Service</h1>
          <p className="text-slate-500 text-sm">Last updated: June 2026</p>
        </div>

        <div className="space-y-8 text-slate-700 leading-relaxed">
          <p className="text-slate-500 text-sm border border-amber-200 bg-amber-50 rounded-lg p-4">
            <strong className="text-amber-700">Note:</strong> This is a starter terms of service. Have it reviewed by a qualified attorney before publishing your site publicly.
          </p>

          {[
            {
              title: "1. Agreement to terms",
              body: `By using this website or engaging Edatix for services, you agree to these Terms of Service. If you do not agree, do not use our website or services.`,
            },
            {
              title: "2. Services",
              body: `Edatix provides e-commerce data management and operations services for tire and wheel businesses, including but not limited to catalog management, pricing management, shipping cost analysis, and the free fitment chatbot. The specific scope of paid services is defined in individual service agreements or statements of work agreed upon in writing.`,
            },
            {
              title: "3. Free fitment chatbot",
              body: `The fitment chatbot is offered at no charge as-is. Edatix makes reasonable efforts to ensure the accuracy of fitment data but does not warrant that the chatbot will be error-free or uninterrupted. Edatix is not liable for wrong-fit orders that result from chatbot output. Clients are responsible for verifying fitment data before relying on it for customer-facing use.`,
            },
            {
              title: "4. Client responsibilities",
              body: `Clients agree to provide accurate data and access necessary for Edatix to perform the services. Clients retain ownership of their product data and catalog content. Clients are responsible for ensuring they have the rights to any product data, images, or content they provide to Edatix.`,
            },
            {
              title: "5. Intellectual property",
              body: `Edatix retains ownership of its processes, tools, and methodologies. Client data and catalog content remains the property of the client. Work product created for clients (cleaned catalog data, corrected listings, etc.) becomes the property of the client upon full payment.`,
            },
            {
              title: "6. Payment",
              body: `Payment terms for paid services are defined in individual service agreements. Monthly retainers are billed at the start of each month. Project work is invoiced upon completion or per agreed milestones. Overdue invoices may result in suspension of services.`,
            },
            {
              title: "7. Cancellation",
              body: `Ongoing monthly services may be cancelled with 30 days written notice. Project work may be cancelled with payment for work completed to date. The free fitment chatbot may be discontinued by either party at any time.`,
            },
            {
              title: "8. Limitation of liability",
              body: `Edatix's liability for any claim arising from services is limited to the fees paid in the prior 30 days. Edatix is not liable for indirect, incidental, or consequential damages including lost profits, lost sales, or marketplace penalties.`,
            },
            {
              title: "9. Confidentiality",
              body: `Both parties agree to keep confidential any non-public business information shared in the course of the engagement. This does not apply to information that becomes publicly known through no breach of this agreement.`,
            },
            {
              title: "10. Changes to terms",
              body: `We may update these terms from time to time. Continued use of our website or services after changes constitutes acceptance. Material changes to service agreements will be communicated directly.`,
            },
            {
              title: "11. Governing law",
              body: `These terms are governed by applicable law. Any disputes will be resolved through good-faith negotiation before pursuing other remedies.`,
            },
            {
              title: "12. Contact",
              body: `Questions about these terms? Email info@edatix.com.`,
            },
          ].map((section) => (
            <section key={section.title}>
              <h2 className="text-lg font-bold text-slate-900 mb-2">{section.title}</h2>
              <p>{section.body}</p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

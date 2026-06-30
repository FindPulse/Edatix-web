import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy â€” Edatix",
  description: "Privacy policy for Edatix â€” how we collect, use, and protect your information.",
};

export default function PrivacyPage() {
  return (
    <div className="bg-white py-16 md:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-orange-500 text-sm font-semibold uppercase tracking-widest mb-2">Legal</p>
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Privacy Policy</h1>
          <p className="text-slate-500 text-sm">Last updated: June 2026</p>
        </div>

        <div className="prose prose-slate max-w-none space-y-8 text-slate-700 leading-relaxed">
          <p className="text-slate-500 text-sm border border-amber-200 bg-amber-50 rounded-lg p-4">
            <strong className="text-amber-700">Note:</strong> This is a starter privacy policy. Have it reviewed by a qualified attorney before publishing your site publicly.
          </p>

          {[
            {
              title: "1. Who we are",
              body: `Edatix ("we," "our," or "us") is an e-commerce data and operations service company. Our website is edatix.com. You can reach us at info@edatix.com.`,
            },
            {
              title: "2. Information we collect",
              body: `We collect information you provide directly to us â€” such as when you fill out a contact form, request the free fitment chatbot, or book an audit call. This may include your name, company name, email address, phone number, and information about your business. We also collect basic analytics data (pages visited, browser type, referrer) through our website host to understand how people use our site.`,
            },
            {
              title: "3. How we use your information",
              body: `We use the information we collect to respond to your inquiries, provide the services you request, send you information about our services (if you have opted in), and improve our website and offerings. We do not sell your personal information to third parties.`,
            },
            {
              title: "4. Form submissions",
              body: `Contact and chatbot request forms on this website are processed through Formspree (formspree.io), a third-party form service. When you submit a form, your data is transmitted to and stored by Formspree in accordance with their privacy policy. We receive your submission via email.`,
            },
            {
              title: "5. Cookies and analytics",
              body: `Our website may use cookies and basic analytics tools to understand site traffic and usage patterns. We do not use advertising trackers or behavioral profiling. You can disable cookies in your browser settings.`,
            },
            {
              title: "6. Data retention",
              body: `We retain contact form submissions and business correspondence as long as it is reasonably necessary for business purposes. You may request deletion of your data by emailing info@edatix.com.`,
            },
            {
              title: "7. Your rights",
              body: `Depending on your location, you may have rights to access, correct, or delete personal information we hold about you. To exercise these rights, email us at info@edatix.com. We will respond within 30 days.`,
            },
            {
              title: "8. Third-party links",
              body: `Our website may contain links to third-party websites (such as Formspree, Calendly, or marketplace platforms). We are not responsible for the privacy practices of those sites.`,
            },
            {
              title: "9. Changes to this policy",
              body: `We may update this policy from time to time. The date at the top of this page reflects the most recent revision. Continued use of our website after changes constitutes acceptance of the updated policy.`,
            },
            {
              title: "10. Contact",
              body: `Questions about this privacy policy? Email info@edatix.com.`,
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

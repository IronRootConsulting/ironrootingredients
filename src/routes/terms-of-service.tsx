import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, LegalHeading } from "@/components/site/LegalPage";

const title = "Terms of Service — IronRoot Ingredients";
const description =
  "The terms that govern use of the IronRoot Ingredients website, including website content, submissions, and limitations of liability.";

export const Route = createFileRoute("/terms-of-service")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "https://ironrootingredients.com/terms-of-service" },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://ironrootingredients.com/terms-of-service" }],
  }),
  component: TermsOfService,
});

function TermsOfService() {
  return (
    <LegalPage title="Terms of Service" updated="January 2026">
      <p>
        These terms govern your use of the IronRoot Ingredients website, operated by IronRoot
        Consulting LLC. By using this website, you agree to them.
      </p>

      <div className="space-y-4">
        <LegalHeading>Use of This Website</LegalHeading>
        <p>
          You may use this website for legitimate business purposes: reviewing the categories we
          represent, learning about our capabilities, and contacting us about ingredient supply. You
          agree not to use the website to transmit unlawful, harmful, or misleading content, to
          attempt unauthorized access, or to interfere with its normal operation.
        </p>
      </div>

      <div className="space-y-4">
        <LegalHeading>Website Content</LegalHeading>
        <p>
          Product listings, category descriptions, and capability statements on this website are
          provided for general informational purposes. They are not an offer, a quotation, or a
          guarantee of availability, specification, or price. Binding terms for any supply
          arrangement are set out in a written quotation, purchase order, or agreement.
        </p>
      </div>

      <div className="space-y-4">
        <LegalHeading>Submissions</LegalHeading>
        <p>
          Information you submit through the contact form must be accurate and must be yours to
          share. Submitting the form does not create a supply relationship, a reservation of
          inventory, or a contract of any kind.
        </p>
      </div>

      <div className="space-y-4">
        <LegalHeading>Intellectual Property</LegalHeading>
        <p>
          The IronRoot Ingredients name, wordmark, page design, and written content are the property
          of IronRoot Consulting LLC and may not be reproduced without written permission.
        </p>
      </div>

      <div className="space-y-4">
        <LegalHeading>Limitation of Liability</LegalHeading>
        <p>
          This website is provided on an as-is basis. To the fullest extent permitted by law,
          IronRoot Consulting LLC is not liable for any indirect, incidental, or consequential
          damages arising from your use of, or inability to use, this website or its content.
        </p>
      </div>

      <div className="space-y-4">
        <LegalHeading>Changes and Contact</LegalHeading>
        <p>
          We may update these terms as the business changes; the current version always governs.
          Questions can be sent to Andrew@IronRootIngredients.com or 239-341-4766.
        </p>
      </div>
    </LegalPage>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, LegalHeading } from "@/components/site/LegalPage";

const title = "Privacy Policy — IronRoot Ingredients";
const description =
  "How IronRoot Ingredients collects, uses, and protects the contact information submitted through the website contact form.";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "https://ironrootingredients.com/privacy-policy" },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://ironrootingredients.com/privacy-policy" }],
  }),
  component: PrivacyPolicy,
});

function PrivacyPolicy() {
  return (
    <LegalPage title="Privacy Policy" updated="January 2026">
      <p>
        IronRoot Ingredients, a DBA of IronRoot Consulting LLC, respects the privacy of everyone who
        visits this website. This policy explains what information we collect, why we collect it,
        and how we handle it.
      </p>

      <div className="space-y-4">
        <LegalHeading>Information We Collect</LegalHeading>
        <p>
          We collect only the information you choose to submit through the contact form on this
          website: your name, company, email address, phone number, category of interest, and the
          message you write. We do not require you to create an account, and we do not ask for
          payment information through this website.
        </p>
      </div>

      <div className="space-y-4">
        <LegalHeading>How We Use Your Information</LegalHeading>
        <p>
          We use the information you submit for one purpose: to respond to your inquiry and to
          continue the sourcing conversation you started — sending samples, quoting specifications,
          discussing volumes, and coordinating schedules. We may keep a record of that
          correspondence so that a future request can be handled with the full history in view.
        </p>
      </div>

      <div className="space-y-4">
        <LegalHeading>How We Store and Share Information</LegalHeading>
        <p>
          Submissions are delivered to our business email address through a third-party email
          delivery provider and are retained in our business email records. We do not sell, rent, or
          trade your information to third parties. We share it only with service providers that make
          this website and our email function, or where we are required to do so by law.
        </p>
      </div>

      <div className="space-y-4">
        <LegalHeading>Cookies and Analytics</LegalHeading>
        <p>
          This website does not use advertising cookies or sell browsing data. Any technical data
          collected by our hosting provider is used solely to keep the site available and secure.
        </p>
      </div>

      <div className="space-y-4">
        <LegalHeading>Your Choices</LegalHeading>
        <p>
          You may ask us at any time to review, correct, or delete the contact information you have
          submitted. Send that request to Andrew@IronRootIngredients.com or call 239-341-4766, and
          we will act on it promptly.
        </p>
      </div>

      <div className="space-y-4">
        <LegalHeading>Contact</LegalHeading>
        <p>
          IronRoot Ingredients, 5052 Pope John Paul II Boulevard, Suite 108-23, Ave Maria, Florida
          34142. Phone 239-341-4766. Email Andrew@IronRootIngredients.com.
        </p>
      </div>
    </LegalPage>
  );
}

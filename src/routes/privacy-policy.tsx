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
    <LegalPage title="Privacy Policy" updated="December 29, 2026">
      <p>
        IronRoot Ingredients, a DBA of IronRoot Consulting LLC, respects the privacy of everyone who
        visits this website. This policy explains what information we collect, why we collect it,
        and how we handle it.
      </p>

      <div className="space-y-4">
        <LegalHeading>Information We Collect</LegalHeading>
        <p>
          We collect the information you choose to submit through the contact form on this website:
          your name, company, email address, phone number, category of interest, and the message you
          write. We also collect some information automatically when you visit, such as the pages
          you view, how you move through the site, your browser and device type, and your general
          location, as described under Cookies and Analytics below. We do not require you to create
          an account, and we do not ask for payment information through this website.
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
          trade your information to third parties. We share it only with service providers that run
          this website, our contact form, our email delivery, and the analytics tools described
          below, or where we are required to do so by law.
        </p>
      </div>

      <div className="space-y-4">
        <LegalHeading>Cookies and Analytics</LegalHeading>
        <p>
          This website uses a small number of tools to understand how visitors use the site and to
          keep it secure. We do not use advertising cookies, and we do not sell browsing data.
        </p>
        <p>
          <strong>Google Analytics.</strong> We use Google Analytics to see how many people visit
          and which pages they view. Google Analytics uses cookies and collects information such as
          pages viewed, time on site, browser and device type, and general location. You can learn
          more at{" "}
          <a href="https://policies.google.com/privacy" className="underline">
            https://policies.google.com/privacy
          </a>{" "}
          and opt out with Google's browser add-on at{" "}
          <a href="https://tools.google.com/dlpage/gaoptout" className="underline">
            https://tools.google.com/dlpage/gaoptout
          </a>
          .
        </p>
        <p>
          <strong>Microsoft Clarity.</strong> We use Microsoft Clarity to see how visitors use our
          site, through session recordings and heatmaps that show clicks, scrolling, and mouse
          movement. Clarity masks what you type into form fields by default, so we don't see your
          form entries in recordings. Clarity uses cookies and similar technology. Microsoft
          collects this usage data and may use it as described in the Microsoft Privacy Statement at{" "}
          <a href="https://www.microsoft.com/privacy/privacystatement" className="underline">
            https://www.microsoft.com/privacy/privacystatement
          </a>
          .
        </p>
        <p>
          <strong>Spam protection.</strong> Our contact form uses Cloudflare Turnstile to check that
          a real person is submitting it. Turnstile may collect basic browser and device information
          for that check.
        </p>
        <p>
          <strong>Company identification.</strong> We use Leadfeeder (by Dealfront) to match the IP
          address of a visit to the name of the company that owns that network, so we can see which
          businesses visit our site. We see company-level information only, such as the company
          name, industry, and pages viewed. We do not use it to identify individual people. Learn
          more at{" "}
          <a href="https://www.leadfeeder.com/privacy/" className="underline">
            https://www.leadfeeder.com/privacy/
          </a>
          .
        </p>
        <p>
          You can block or delete cookies in your browser settings. The site will still work if you
          do.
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

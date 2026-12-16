import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { site } from "@/lib/site";

// TODO: update this date whenever you change this policy
const EFFECTIVE_DATE = "December 16, 2026";

export const metadata: Metadata = {
  title: `Privacy Policy | ${site.name}`,
  description: `How ${site.name} collects, uses and protects your information.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" effectiveDate={EFFECTIVE_DATE}>
      <p>
        {site.name} (&quot;we,&quot; &quot;us&quot; or &quot;our&quot;) respects your privacy.
        This policy explains what information we collect when you visit this website or contact
        us, how we use it, and the choices you have.
      </p>

      <h2>1. Information we collect</h2>
      <p>We keep data collection to a minimum. This site has no sign-up forms or user accounts.</p>
      <ul>
        <li>
          <strong>Information you send us.</strong> When you email us, we receive your name, email
          address and anything you choose to include in your message.
        </li>
        <li>
          <strong>Booking details.</strong> When you book a call through Calendly, you give
          Calendly your name, email address, the time you picked and any answers you add. Calendly
          shares those details with us so we can hold the meeting.
        </li>
        <li>
          <strong>Basic technical data.</strong> Like most websites, our hosting provider
          automatically records standard technical information when you visit, such as your IP
          address, browser type, device type, the pages you request and the date and time of your
          visit. This is used to deliver the site and keep it secure.
        </li>
      </ul>

      <h2>2. How we use your information</h2>
      <ul>
        <li>To reply to your questions and schedule and hold consultations.</li>
        <li>To prepare proposals and provide services you ask us for.</li>
        <li>To run, secure and improve this website.</li>
        <li>To meet legal, tax or accounting obligations.</li>
      </ul>
      <p>
        We do not sell your personal information, and we do not share it with anyone for their
        own marketing.
      </p>

      <h2>3. Who we share it with</h2>
      <p>
        We only share information with service providers that help us run the business, and only
        as much as they need to do their job:
      </p>
      <ul>
        <li>
          <strong>Vercel</strong>, which hosts this website (
          <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">
            Vercel privacy policy
          </a>
          ).
        </li>
        <li>
          <strong>Calendly</strong>, which handles call booking (
          <a href="https://calendly.com/privacy" target="_blank" rel="noopener noreferrer">
            Calendly privacy policy
          </a>
          ).
        </li>
        <li>
          <strong>Google</strong>, which provides our email, calendar and video meetings (
          <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
            Google privacy policy
          </a>
          ).
        </li>
      </ul>
      <p>
        We may also disclose information if required by law, to protect our rights or safety, or
        as part of a sale or reorganization of the business.
      </p>

      <h2>4. Cookies and tracking</h2>
      <p>
        This website does not use advertising cookies or third-party analytics trackers. If you
        click through to Calendly or another outside site, that site may use its own cookies under
        its own privacy policy. We don&apos;t control third-party sites and aren&apos;t responsible
        for their practices.
      </p>

      <h2>5. Do Not Track</h2>
      <p>
        Some browsers send a &quot;Do Not Track&quot; signal. Because this site does not track you
        across other websites or over time, there is nothing for that signal to switch off, so we
        do not change how the site behaves when we receive it.
      </p>

      <h2>6. How long we keep it</h2>
      <p>
        We keep emails and booking records for as long as we need them to talk with you, provide
        services, and keep proper business records. After that we delete them or keep them only
        where the law requires.
      </p>

      <h2>7. How we protect it</h2>
      <p>
        We use reputable providers, secure connections (HTTPS) and account security such as
        two-factor authentication. No method of sending or storing data online is 100% secure,
        but we take reasonable steps to protect your information.
      </p>

      <h2>8. Your choices and rights</h2>
      <p>
        You can ask us at any time to see, correct or delete the personal information we hold
        about you. Just email us and we&apos;ll respond within a reasonable time. Depending on
        where you live, you may have extra rights under your state&apos;s privacy laws, and we
        will honor them as required.
      </p>

      <h2>9. Data we handle for our clients</h2>
      <p>
        When we run marketing, build websites or set up AI agents and automations for a business,
        we may handle information about that business&apos;s own customers. For example:
      </p>
      <ul>
        <li>Names, phone numbers and emails from leads, forms and bookings.</li>
        <li>Chatbot conversations, text messages, and call recordings or transcripts.</li>
        <li>Ad and analytics reports from platforms like Google and Meta.</li>
      </ul>
      <p>In that work, we act on our client&apos;s behalf, and:</p>
      <ul>
        <li>We use that information only to provide services to that client.</li>
        <li>We never sell it or use it for our own marketing.</li>
        <li>
          We process it with trusted tools needed to run the service, such as phone and messaging
          providers (for example Twilio), AI model providers (for example OpenAI or Anthropic),
          ad platforms, hosting and automation tools.
        </li>
        <li>We delete it or return it to the client when our work ends, unless the law requires otherwise.</li>
      </ul>
      <p>
        If you are a customer of one of our clients, that business&apos;s own privacy policy
        applies to you, and you should contact them first with any requests. We will help them
        respond.
      </p>

      <h2>10. Children</h2>
      <p>
        This site is meant for businesses and is not directed to children under 13. We do not
        knowingly collect personal information from children. If you believe a child has sent us
        information, contact us and we will delete it.
      </p>

      <h2>11. Changes to this policy</h2>
      <p>
        We may update this policy from time to time. When we do, we will post the new version on
        this page and change the effective date at the top. Significant changes will be noted
        clearly on this page.
      </p>

      <h2>12. Contact us</h2>
      <p>
        Questions or requests about your privacy? Email{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </LegalPage>
  );
}

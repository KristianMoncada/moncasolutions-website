import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { site } from "@/lib/site";

// TODO: update this date whenever you change these terms
const EFFECTIVE_DATE = "December 16, 2026";

// TODO: change if your business is registered in a different state
const GOVERNING_STATE = "New York";

export const metadata: Metadata = {
  title: `Terms of Service | ${site.name}`,
  description: `The terms that apply to the ${site.name} website and services.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" effectiveDate={EFFECTIVE_DATE}>
      <p>
        These terms apply to the {site.name} website and to the services we provide
        (&quot;we,&quot; &quot;us&quot; or &quot;our&quot;). By using this site or working with
        us, you agree to them. If you don&apos;t agree, please don&apos;t use the site or our
        services.
      </p>

      <h2>1. What we do</h2>
      <p>{site.name} helps businesses grow with three kinds of services:</p>
      <ul>
        <li>
          <strong>Marketing &amp; Growth:</strong> paid ads on Google and Meta, SEO and social
          content, Google Business Profile management, outreach, lead generation and reporting.
        </li>
        <li>
          <strong>AI Agents &amp; Automation:</strong> chatbots, phone answering agents, lead
          follow-up, booking agents and custom workflow automations.
        </li>
        <li>
          <strong>Web &amp; App Development:</strong> websites, landing pages, web and mobile apps,
          dashboards, hosting and maintenance.
        </li>
      </ul>
      <p>
        The information on this website is general. It is not an offer, contract or guarantee
        of any specific result.
      </p>

      <h2>2. Proposals and agreements</h2>
      <p>
        Before any paid work starts, we send a written proposal or service agreement that sets out
        the scope, price, timeline and payment terms. That document, together with these terms,
        makes up our agreement with you. If the two ever conflict, the proposal or service
        agreement wins. Work outside the agreed scope is quoted separately.
      </p>

      <h2>3. Free consultations</h2>
      <p>
        Consultations are free and come with no obligation. Ideas or estimates we share during a
        call are general guidance until they are confirmed in writing.
      </p>

      <h2>4. Payment</h2>
      <ul>
        <li>
          <strong>Projects</strong> (such as a website, app or automation build) are usually
          billed with a deposit before work begins and the balance at launch, unless your proposal
          says otherwise.
        </li>
        <li>
          <strong>Monthly plans</strong> (such as marketing, hosting, maintenance or agent
          management) are billed in advance each month and continue until either side cancels.
          Unless your agreement says otherwise, you can cancel with 30 days&apos; written notice.
        </li>
        <li>
          Fees already paid for work performed or for the current month are not refundable,
          unless your agreement says otherwise.
        </li>
        <li>
          If an invoice is more than 15 days late, we may pause work, campaigns or hosted
          services until it is paid.
        </li>
      </ul>

      <h2>5. Third-party costs</h2>
      <p>
        Many of our services run on outside platforms. Unless your proposal says the cost is
        included, you pay these directly or we pass them through at cost. Examples include:
      </p>
      <ul>
        <li>Ad spend on Google, Meta or other ad platforms.</li>
        <li>Phone numbers, calls and text messages (for example through Twilio).</li>
        <li>AI model usage (for example OpenAI or Anthropic) and automation tools.</li>
        <li>Domains, hosting, email, app store fees and software subscriptions.</li>
      </ul>
      <p>
        These platforms have their own terms, pricing and policies, which can change. We
        aren&apos;t responsible for their outages, price changes, account suspensions or ad
        approval decisions.
      </p>

      <h2>6. Your accounts and ownership</h2>
      <ul>
        <li>
          Your domain, ad accounts, Google Business Profile, social pages and similar accounts
          should be in your name. We&apos;ll ask for access as needed, and you can remove our
          access at any time.
        </li>
        <li>
          Once you have paid in full, you own the final deliverables we create specifically for
          you, such as your website content, designs, ad creative and custom code.
        </li>
        <li>
          We keep ownership of our general tools, templates, know-how and reusable code. You
          receive a lasting license to use any of it that is built into your deliverables.
        </li>
        <li>
          Unless you tell us otherwise, we may mention you as a client and show the work in our
          portfolio. We will never share your confidential information.
        </li>
      </ul>

      <h2>7. Your responsibilities</h2>
      <ul>
        <li>
          Give us accurate information, timely feedback and the access we need. Delays on your
          side can move timelines.
        </li>
        <li>
          Make sure the content, logos and images you give us are yours to use, and that your
          offers and claims are truthful.
        </li>
        <li>
          Follow the laws that apply to your business, including getting any consent required to
          text, call, email or record your customers. Where we set up messaging or call
          recording for you, we&apos;ll help with consent language, but your business is
          responsible for using it properly.
        </li>
      </ul>

      <h2>8. AI agents and automation</h2>
      <p>
        Chatbots, phone agents and other automated tools can make mistakes, misunderstand
        questions or give incomplete answers. We test them before launch and adjust them over
        time, but you should review their setup, keep their information up to date and not rely
        on them for emergencies, legal, medical or financial advice, or other high-risk
        decisions. You are responsible for the answers and offers your agents give your
        customers based on the information you approve.
      </p>

      <h2>9. Results</h2>
      <p>
        We work hard to get you good results, but we can&apos;t guarantee specific outcomes such
        as rankings, leads, sales, ad performance or return on investment. Those depend on many
        things outside our control, including your market, budget, competition and the
        platforms&apos; own rules.
      </p>

      <h2>10. Confidentiality</h2>
      <p>
        We keep your business information, customer data and account access confidential, and we
        use it only to provide our services to you. Our{" "}
        <Link href="/privacy">Privacy Policy</Link> explains how we handle personal information.
      </p>

      <h2>11. Using this website</h2>
      <p>When using this site, please don&apos;t:</p>
      <ul>
        <li>Break any law or use the site for fraud or spam.</li>
        <li>Try to hack, overload, scrape at scale or interfere with the site.</li>
        <li>Copy our content, name or logo, or reuse them in a way that suggests they&apos;re yours.</li>
      </ul>
      <p>
        This site links to outside services such as Calendly. We don&apos;t control those sites
        and aren&apos;t responsible for their content or practices.
      </p>

      <h2>12. No warranties</h2>
      <p>
        Except for what is promised in your written agreement, our website and services are
        provided &quot;as is.&quot; To the fullest extent the law allows, we make no other
        warranties, including that the site or any software will be error-free or always
        available.
      </p>

      <h2>13. Limitation of liability</h2>
      <p>
        To the fullest extent the law allows, {site.name} will not be liable for any indirect,
        incidental, special or consequential damages, or for lost profits, data or business. Our
        total liability for any claim related to our services is limited to the amount you paid
        us for those services in the three months before the claim. This section does not limit
        anything that cannot be limited by law.
      </p>

      <h2>14. Ending our work together</h2>
      <p>
        Either side may end a project or monthly plan as described in your agreement. When work
        ends, you pay for work done up to that date, and we hand over your files, remove our
        access to your accounts on request, and help move hosted services to you or a new
        provider within a reasonable time.
      </p>

      <h2>15. Governing law</h2>
      <p>
        These terms are governed by the laws of the State of {GOVERNING_STATE}, without regard to
        its conflict-of-law rules. Any dispute will be handled in the state or federal courts
        located in {GOVERNING_STATE}. Before going to court, we both agree to try to resolve the
        issue by talking it through in good faith.
      </p>

      <h2>16. Changes to these terms</h2>
      <p>
        We may update these terms from time to time. The new version will be posted on this page
        with a new effective date. Changes don&apos;t affect a signed agreement unless both sides
        agree in writing.
      </p>

      <h2>17. Contact us</h2>
      <p>
        Questions about these terms? Email <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </LegalPage>
  );
}
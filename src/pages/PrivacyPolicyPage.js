import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useLocation } from "react-router-dom";

// Update this date whenever the policy changes.
const EFFECTIVE_DATE = "December 30, 2026";
const CONTACT_EMAIL = "info@peech.tech";

const Section = ({ id, title, children }) => (
  <section id={id} className="mb-12 scroll-mt-28">
    <h2 className="text-xl sm:text-2xl font-semibold text-white mb-4">{title}</h2>
    <div className="space-y-4 text-gray-300 leading-relaxed">{children}</div>
  </section>
);

const List = ({ items }) => (
  <ul className="list-disc pl-6 space-y-2">
    {items.map((item, i) => (
      <li key={i}>{item}</li>
    ))}
  </ul>
);

const MailLink = () => (
  <a
    href={`mailto:${CONTACT_EMAIL}`}
    className="text-primary-500 hover:text-primary-400 transition-colors"
  >
    {CONTACT_EMAIL}
  </a>
);

const PrivacyPolicyPage = () => {
  const { hash, key } = useLocation();

  // `key` changes on every link click, so the footer links also work when the
  // visitor is already on this page.
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) {
      target.scrollIntoView({ behavior: "instant", block: "start" });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [hash, key]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pt-20 bg-black-950 min-h-screen"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <header className="mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Privacy Policy
          </h1>
          <p className="text-gray-400 text-sm">Effective date: {EFFECTIVE_DATE}</p>
          <p className="text-gray-300 leading-relaxed mt-6">
            This policy explains what personal information Peech ("we", "us")
            collects through peech.tech, how we use it, who we share it with
            and the choices you have. It applies to this website only.
          </p>
        </header>

        <Section id="what-we-collect" title="1. Information we collect">
          <p>
            <strong className="text-white">Information you give us.</strong>{" "}
            When you use the contact form we collect your first and last name,
            email address, company (optional), subject and message. If you email
            us directly, for example about a job opening, we receive whatever
            you include, such as your CV.
          </p>
          <p>
            <strong className="text-white">Information collected automatically.</strong>{" "}
            Like any website, the servers that deliver this site and its fonts
            and scripts receive technical data with each request, such as your
            IP address, browser type, the page requested and the time of the
            request. We do not use analytics tools, advertising trackers or
            tracking cookies on this site.
          </p>
          <p id="cookies" className="scroll-mt-28">
            <strong className="text-white">Cookies and local storage.</strong>{" "}
            peech.tech does not set cookies. The form service we use may store
            a small timestamp in your browser's local storage to prevent
            repeated submissions; it does not identify you.
          </p>
        </Section>

        <Section id="how-we-use" title="2. How we use your information">
          <List
            items={[
              "To reply to your enquiry and follow up on it.",
              "To manage our relationships with clients, prospective clients and job candidates.",
              "To keep the website secure and working, and to improve it.",
              "To comply with legal obligations.",
            ]}
          />
          <p>We do not use your information for automated decision-making or profiling.</p>
        </Section>

        <Section id="sharing" title="3. How we share your information">
          <p>
            <strong className="text-white">We do not sell or rent your personal information</strong>,
            and we do not share it for cross-context behavioural advertising.
            We share it only with service providers that process it on our
            behalf to run this website:
          </p>
          <List
            items={[
              <>
                <strong className="text-white">GitHub Pages</strong> (GitHub, Inc.) hosts the
                website and receives standard request data such as IP addresses.
              </>,
              <>
                <strong className="text-white">EmailJS</strong> delivers contact form
                submissions to our inbox.
              </>,
              <>
                <strong className="text-white">Our business email provider</strong> stores
                the emails and form submissions we receive.
              </>,
              <>
                <strong className="text-white">Google Fonts</strong> (Google LLC) serves the
                fonts used on the site and receives your IP address when they load.
              </>,
            ]}
          />
          <p>
            We may also disclose information if required by law, to protect our
            rights or the safety of others, or as part of a merger or
            acquisition of our business.
          </p>
        </Section>

        <Section id="do-not-track" title={'4. "Do Not Track" signals'}>
          <p>
            Some browsers can send a "Do Not Track" (DNT) signal. Because
            peech.tech does not track visitors over time or across other
            websites, and does not use analytics or advertising trackers, the
            site works the same way whether or not a DNT signal is sent. We do
            not allow third parties to collect personal information about your
            online activities over time or across websites through this site.
          </p>
        </Section>

        <Section id="your-choices" title="5. Your choices and rights">
          <p>You can ask us to:</p>
          <List
            items={[
              "tell you what personal information we hold about you and give you a copy;",
              "correct information that is inaccurate;",
              "delete your information.",
            ]}
          />
          <p>
            To make a request, email <MailLink />. We may need to confirm your
            identity before acting on it, and we will respond within 45 days.
            We will not treat you differently for exercising these rights.
          </p>
        </Section>

        <Section id="retention" title="6. How long we keep information">
          <p>
            We keep enquiry and candidate information only as long as needed to
            respond and manage the relationship, or as required by law, and then
            delete it.
          </p>
        </Section>

        <Section id="security" title="7. Security">
          <p>
            We use reasonable safeguards to protect your information. No method
            of transmission or storage is completely secure, so we cannot
            guarantee absolute security.
          </p>
        </Section>

        <Section id="children" title="8. Children">
          <p>
            This website is intended for businesses and is not directed at
            children under 16. We do not knowingly collect their personal
            information.
          </p>
        </Section>

        <Section id="international" title="9. International transfers">
          <p>
            Our team and service providers operate in several countries,
            including the United States and India, so your information may be
            processed outside the country where you live.
          </p>
        </Section>

        <Section id="updates" title="10. Changes to this policy">
          <p>
            We may update this policy from time to time. We will post any
            changes on this page and update the effective date at the top.
          </p>
        </Section>

        <Section id="contact" title="11. Contact us">
          <p>
            Questions about this policy or your information? Email{" "}
            <MailLink />.
          </p>
        </Section>
      </div>
    </motion.div>
  );
};

export default PrivacyPolicyPage;

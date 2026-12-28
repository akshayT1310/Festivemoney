
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import * as Icons from "lucide-react";
import {
  Check,
  ArrowRight,
  ShieldCheck,
  Search,
  FileCheck,
  Scale
} from "lucide-react";

import { CATEGORIES, bySlug } from "../data/categories.js";
import LeadForm from "../forms/LeadForm.jsx";
import Calculator from "../components/Calculator.jsx";
import ContactInquiry from "./ContactInquiry.jsx";
const Icon = ({ name, size = 26 }) => {
  const C = Icons[name] || Icons.Wallet;
  return <C size={size} />;
};

export function Faq({ items }) {
  const [open, setOpen] = useState(0);

  return (
    <div className="faq-list">
      {items.map(([q, x], i) => (
        <article key={q} className={open === i ? "open" : ""}>
          <button onClick={() => setOpen(open === i ? -1 : i)}>
            <span>{q}</span>
            <b>{open === i ? "−" : "+"}</b>
          </button>
          {open === i && <p>{x}</p>}
        </article>
      ))}
    </div>
  );
}

export function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <div className="kicker">● USA LOAN INFORMATION, MADE CLEAR</div>
            <h1>Know the real cost <span>before you borrow.</span></h1>
            <p>
              Explore personal, payday, installment, debt consolidation,
              auto and emergency loan options. Compare APR, fees and repayment first.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-amber big" to="/loans/payday-loans">
                See My Options <ArrowRight size={18} />
              </Link>
              <a className="btn btn-outline big" href="#categories">
                Explore Categories
              </a>
            </div>
            <div className="trust-row">
              <span><ShieldCheck size={17} /> No fake promises</span>
              <span><Check size={17} /> Free to explore</span>
              <span><Check size={17} /> No obligation</span>
            </div>
          </div>

          <div className="hero-img">
            <img
              src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80"
              alt="Reviewing finances"
            />
            <div className="hero-caption">
              <span>BEFORE YOU BORROW</span>
              <strong>Compare APR, fees & repayment</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="categories">
        <div className="wrap">
          <div className="heading">
            <span>LOAN CATEGORIES</span>
            <h2>What are you looking for today?</h2>
            <p>Every category has its own guide and questionnaire.</p>
          </div>

          <div className="cat-grid">
            {CATEGORIES.map(c => (
              <article className="cat-card" key={c.slug}>
                <img src={c.image} alt={c.title} loading="lazy" />
                <div className="cat-body">
                  <span className="cat-icon">
                    <Icon name={c.icon} />
                  </span>
                  <h3>{c.title}</h3>
                  <strong>{c.amount}</strong>
                  <p>{c.desc}</p>
                  <Link className="btn btn-primary" to={`/loans/${c.slug}`}>
                    Explore <ArrowRight size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section soft" id="how">
        <div className="wrap">
          <div className="heading">
            <span>HOW IT WORKS</span>
            <h2>Three simple steps</h2>
          </div>
          <div className="steps">
            {[
              [Search, "Choose your goal", "Pick the loan category that matches your need."],
              [FileCheck, "Answer a few questions", "Short category-specific questions. No SSN or bank password, ever."],
              [Scale, "Review & compare", "Compare APR, fees, term and total repayment."]
            ].map(([I, t, d], i) => (
              <article key={t}>
                <b>0{i + 1}</b>
                <span><I size={26} /></span>
                <h3>{t}</h3>
                <p>{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="heading">
            <span>WHY FESTIVEMONEY</span>
            <h2>Built for clarity, not pressure</h2>
          </div>
          <div className="feature-grid">
            {[
              ["Compare the full cost", "APR, fees and total repayment together, not just monthly payment."],
              ["Honest information", "No guaranteed approval or instant-funding claims."],
              ["Category-specific guides", "Each loan type explained in plain language."],
              ["You stay in control", "Exploring is free, with no obligation."]
            ].map(([t, d]) => (
              <article key={t}>
                <span><Check size={22} /></span>
                <h3>{t}</h3>
                <p>{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Calculator />

      <section className="section soft" id="faq">
        <div className="wrap narrow">
          <div className="heading">
            <span>FAQs</span>
            <h2>Frequently Asked Questions</h2>
          </div>
          <Faq items={[
            ["Is FestiveMoney a lender?", "No. It is an informational and lead-generation platform; decisions are made by third-party providers."],
            ["Is approval guaranteed?", "No. Eligibility, rates and availability vary by provider, state and profile."],
            ["What should I compare?", "APR, fees, term, monthly payment and total repayment."],
            ["Is it free?", "Yes, exploring is free and creates no obligation."],
            ["What should I never share?", "SSN, bank password, card number or account credentials."]
          ]} />
        </div>
      </section>

      <section className="final-cta">
        <div className="wrap">
          <h2>Your next step, made simple.</h2>
          <p>Choose a category and explore clear options.</p>
          <Link className="btn btn-amber big" to="/loans/payday-loans">
            Get Started <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}

export function Category() {
  const { slug } = useParams();
  const c = bySlug(slug);

  if (!c) return <NotFound />;

  const related = CATEGORIES.filter(x => x.slug !== slug).slice(0, 3);

  return (
    <>
      <section className="cat-hero">
        <div className="wrap cat-hero-grid">
          <div>
            <div className="kicker">● {c.title.toUpperCase()} · {c.amount}</div>
            <h1>{c.headline}</h1>
            <p>{c.desc}</p>
            <ul className="check-list">
              {c.benefits.map(b => (
                <li key={b}><Check size={17} />{b}</li>
              ))}
            </ul>
            <img className="cat-hero-img" src={c.image} alt={c.title} />
          </div>
          <LeadForm category={c} />
        </div>
      </section>

      <section className="section">
        <div className="wrap two-col">
          <div>
            <span className="eyebrow">ABOUT THIS LOAN</span>
            <h2>Understanding {c.title}</h2>
            <p>
              {c.desc} Review APR, every fee, repayment schedule and total
              repayment. A lower monthly payment over a longer term can cost more overall.
            </p>
            <h3>Important things to consider</h3>
            <ul className="check-list dark">
              {c.consider.map(x => (
                <li key={x}><Check size={16} />{x}</li>
              ))}
            </ul>
          </div>
          <div className="info-stack">
            <article>
              <h3>Typical eligibility factors</h3>
              <ul>{c.eligibility.map(x => <li key={x}>{x}</li>)}</ul>
            </article>
            <article>
              <h3>Documents that may be requested</h3>
              <ul>{c.documents.map(x => <li key={x}>{x}</li>)}</ul>
            </article>
          </div>
        </div>
      </section>

      <section className="section soft">
        <div className="wrap narrow">
          <div className="heading">
            <span>FAQs</span>
            <h2>{c.title} Questions</h2>
          </div>
          <Faq items={c.faqs} />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="heading">
            <span>RELATED</span>
            <h2>Explore other loan types</h2>
          </div>
          <div className="related">
            {related.map(r => (
              <Link key={r.slug} to={`/loans/${r.slug}`}>
                <span><Icon name={r.icon} /></span>
                <div>
                  <h3>{r.title}</h3>
                  <p>{r.desc}</p>
                </div>
                <ArrowRight />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="final-cta">
        <div className="wrap">
          <h2>Ready to explore {c.title.toLowerCase()}?</h2>
          <p>Answer a few questions above — free, no obligation.</p>
          <button
            className="btn btn-amber big"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            Start Now <ArrowRight size={18} />
          </button>
        </div>
      </section>
    </>
  );
}

// LEGAL CONTENT
const LEGAL = {
  about: {
    title: "About Us",
    intro: "Clear financial information. More informed decisions.",
    sections: [
      ["Our Purpose", "FestiveMoney helps consumers across the USA understand loan-related information through educational guides, category-specific resources, calculators, and questionnaires. We aim to make financial information easier to understand."],
      ["Who We Are", "FestiveMoney is an independent informational and lead-generation platform. We are not a bank, direct lender, insurance company, or financial institution. We do not make lending decisions or issue insurance policies."],
      ["Our Approach", "We encourage visitors to review APR, fees, repayment schedules, coverage details, and provider terms before making financial decisions."],
      ["Our Commitment", "We aim to present information clearly and avoid promises of guaranteed approval, savings, or funding."],
      ["Business Address", "1007 N Orange St., 4th Floor, 1264, Wilmington, DE 19801, USA"],
      ["Contact", "Email: support@festivemoney.com"]
    ]
  },

  contact: {
    title: "Contact Us",
    intro: "Have a question about FestiveMoney? We welcome your inquiries.",
    sections: [
      ["Business Address", "1007 N Orange St., 4th Floor, 1264, Wilmington, DE 19801, USA"],
      ["General Support", "Email: support@festivemoney.com\nWebsite: https://festivemoney.com"],
      ["Privacy Requests", "For access, correction, or deletion requests concerning personal information, email support@festivemoney.com with Privacy Request in the subject line."],
      ["Existing Loans and Insurance", "FestiveMoney does not administer independent loan or insurance accounts. Contact your lender or insurer directly for payments, account information, claims, or policy questions."]
    ]
  },
  privacy: {
    title: "Privacy Policy",
    intro: "This Privacy Policy explains how FestiveMoney collects, uses, stores, and discloses information when you visit our website or submit a questionnaire.",
    sections: [
      ["1. Information We Collect", "Depending on the category and questionnaire, we may collect your name, email address, phone number, ZIP code, requested amounts, financial preferences, employment and income-related answers, housing information, vehicle information, insurance-related answers, and consent records. Website infrastructure providers may also process IP addresses, browser details, device information, and technical request logs."],

      ["2. How We Collect Information", "We collect information directly when you visit the website, select a category, complete a questionnaire, submit a form, or contact us. Technical information may be collected by hosting and infrastructure providers when your browser accesses our website."],

      ["3. How We Use Information", "We may use submitted information to process questionnaire submissions, create and maintain lead records, organize leads by category, respond to inquiries, maintain website security, prevent misuse, and meet legal obligations."],

      ["4. Database Storage", "When you submit a form, the information is transmitted to our backend application for processing. Our configured application uses Supabase database infrastructure to store lead records. Depending on the form, records may include your contact information, ZIP code, selected category, questionnaire answers, consent information, and submission timestamp. Authorized personnel may access these records for legitimate operational purposes."],

      ["5. Sharing of Information", "We may use hosting, database, security, and infrastructure providers to operate our services. These providers may process information as necessary to provide their services. Submission of a questionnaire does not by itself mean that information is automatically sent to a lender. Any additional sharing with independent lenders, insurers, or other providers must be explained in the applicable disclosure and supported by the required consent or other legal basis. We may also disclose information when required by law or reasonably necessary to protect our rights and security."],

      ["6. Cookies and Similar Technologies", "Our website infrastructure and third-party services may use cookies, local storage, or similar technologies for functionality, security, and preferences. External resources, including font services, may receive technical connection information. Any introduction of analytics, advertising pixels, or additional tracking technologies should be reflected in this policy and accompanied by required choices or consent."],

      ["7. Data Retention", "We retain personal information for as long as reasonably necessary to process requests, maintain business records, resolve disputes, protect our services, and comply with legal obligations. Retention periods may vary according to the type of information and its purpose. Information no longer necessary should be securely deleted or de-identified, subject to applicable legal requirements."],

      ["8. Data Security", "We use reasonable technical and organizational safeguards intended to protect personal information against unauthorized access, alteration, disclosure, or destruction. Access to administrative records should be restricted to authorized personnel. No internet transmission or storage system can be guaranteed completely secure. Do not submit Social Security numbers, bank passwords, online banking credentials, or payment-card details through standard forms."],

      ["9. Your Privacy Rights", "Depending on your location and applicable law, you may have rights to request access to, correction of, or deletion of personal information, withdraw consent where applicable, or opt out of certain data processing activities. You may also have a right to appeal certain decisions. Contact support@festivemoney.com to submit a request. We may need to verify your identity and may retain certain information where legally permitted or required."],

      ["10. Children's Privacy", "FestiveMoney is intended for individuals aged 18 and older. We do not knowingly seek personal information from children. If you believe a minor has submitted information through our website, contact us so that we can review the matter."],

      ["11. Third-Party Websites", "Our website may contain links to independent third-party websites. We do not control their content, security, privacy policies, or services. Their own privacy policies apply when you visit those websites."],

      ["12. Changes to This Policy", "We may update this Privacy Policy when our website, data practices, providers, or legal requirements change. The latest revision date will appear at the top of this page."],

      ["13. Contact Information", "For privacy questions and requests, email support@festivemoney.com. Website: https://festivemoney.com."]
    ]
  },

  terms: {
    title: "Terms of Service",
    intro: "Please read these Terms of Service carefully before accessing or using FestiveMoney. By using our website, you agree to these terms.",
    sections: [
      ["1. About FestiveMoney", "FestiveMoney provides educational information, category-specific guides, calculators, and questionnaires relating to personal finance, loans, and insurance. FestiveMoney is not a bank, direct lender, insurance company, or financial institution. We do not issue loans, make credit decisions, or guarantee the availability of financial products. Website content is general information and is not individualized financial, legal, tax, or insurance advice."],

      ["2. Eligibility", "You may use FestiveMoney only if you are at least 18 years old, legally capable of entering into binding agreements, and permitted to use the website under applicable law. Do not provide another person's information without their authorization or legal authority."],

      ["3. Forms and Information You Provide", "Our questionnaires may request contact details, ZIP code, requested amounts, financial preferences, employment information, housing information, vehicle details, and insurance-related answers. You agree to provide accurate information. Submitted information may be transmitted to our backend and stored in database infrastructure as described in our Privacy Policy. Never enter Social Security numbers, bank passwords, online banking credentials, or payment-card information into standard forms."],

      ["4. Consent and Communications", "Review all disclosures carefully before submitting a form or selecting a consent checkbox. Submitting a questionnaire does not automatically authorize every lender, advertiser, or third party to contact you. Where applicable law requires separate consent for automated marketing calls or text messages, that consent must be obtained through an appropriate disclosure identifying the relevant seller and authorized communication method. Optional marketing consent should not be treated as a condition of accessing general informational content."],

      ["5. Loan-Related Information", "FestiveMoney does not lend money, approve applications, determine creditworthiness, or set interest rates. Loan amounts, APR examples, fees, eligibility information, and calculator results are informational and may not represent an actual offer. Actual terms are determined by independent providers and applicable law. Before accepting a loan, review the APR, finance charges, fees, repayment schedule, total repayment, late-payment costs, renewal provisions, and prepayment conditions."],

      ["6. Insurance-Related Information", "FestiveMoney does not issue insurance policies, underwrite coverage, or determine premiums. Coverage, exclusions, eligibility, prices, and policy terms are determined by independent insurance providers. Review the complete policy before purchasing coverage."],

      ["7. Third-Party Providers", "Third-party providers operate independently and determine their own products, prices, eligibility requirements, and agreements. Submitting a questionnaire does not guarantee a provider match, contact, quote, loan approval, insurance coverage, savings, or funding. Agreements entered into with independent providers are between you and those providers."],

      ["8. Privacy and Data Protection", "Your use of FestiveMoney is also governed by our Privacy Policy, which explains how submitted information is collected, processed, stored, and disclosed. Review applicable notices and consent disclosures before submitting personal information."],

      ["9. Payments and Fees", "Unless expressly disclosed otherwise, browsing informational content and submitting a questionnaire does not itself require payment to FestiveMoney. Do not submit payment-card information or banking credentials through standard questionnaires. Any future paid service will be subject to additional terms disclosed before use."],

      ["10. Acceptable Use", "You agree not to use the website unlawfully, submit fraudulent or unauthorized information, impersonate another person, interfere with website operations, introduce malicious code, or attempt unauthorized access to systems or data. We may restrict access where reasonably necessary to protect the website and its users."],

      ["11. Website Content and Availability", "We make reasonable efforts to maintain useful content, but information may be incomplete, outdated, or unavailable in certain locations. We do not guarantee uninterrupted access or that all features will always be available. External links are provided for convenience, and we do not control all third-party content or services."],

      ["12. Disclaimer of Warranties", "To the fullest extent permitted by applicable law, the website is provided on an as-is and as-available basis. We do not guarantee that information will always be accurate, complete, secure, uninterrupted, or error-free. Nothing in these terms excludes any right or protection that cannot legally be excluded."],

      ["13. Limitation of Liability", "To the extent permitted by applicable law, FestiveMoney will not be responsible for indirect, incidental, special, or consequential losses arising from use of the website, reliance on general information, or dealings with independent providers. This section does not limit liability that cannot legally be excluded."],

      ["14. Changes to These Terms", "We may update these Terms of Service to reflect changes to our website, services, or legal requirements. The latest revision date will appear at the top of this page. Where required by law, additional notice or agreement will be provided."],

      ["15. Applicable Law", "These terms are subject to applicable federal and state laws and mandatory consumer protections. Nothing in these terms is intended to remove rights that cannot legally be waived. FortuneAdsLLC reserves all rights for the promotion of this website."],

      ["16. Contact Us", "For questions about these Terms of Service, contact support@festivemoney.com. Website: https://festivemoney.com."]
    ]
  },

  disclaimer: {
    title: "Disclaimer",
    intro: "Important information about the nature, accuracy, and limitations of the content and services provided by FestiveMoney.",
    sections: [
      ["General Information", "FestiveMoney is an informational and questionnaire-based website. We are not a bank, direct lender, insurance company, credit provider, or financial advisor. Our content is for general educational purposes and is not individualized financial, legal, tax, or insurance advice."],

      ["No Loan Approval or Guarantee", "FestiveMoney does not make lending decisions, approve loans, determine interest rates, or guarantee financing. Amounts, APR examples, fees, repayment illustrations, and eligibility information are informational and may differ from actual provider terms. No approval, savings, provider match, rate, or funding time is guaranteed."],

      ["Third-Party Providers", "Independent lenders, insurers, and other service providers determine their own products, prices, eligibility criteria, terms, and availability. Review all provider disclosures, privacy notices, agreements, fees, and repayment obligations before proceeding."],

      ["Accuracy of Information", "We make reasonable efforts to keep information useful and current. However, laws, rates, fees, eligibility requirements, and provider offerings may change. We do not guarantee that all information is complete, current, or applicable to every visitor or location."],

      ["Personal Information", "Information submitted through our forms may be processed and stored as described in our Privacy Policy. Do not submit Social Security numbers, bank passwords, online banking credentials, or payment-card details through standard forms."],

      ["Your Responsibility", "You are responsible for reviewing financial products carefully and deciding whether any product or service is appropriate for your circumstances. Consider speaking with a qualified professional before making significant financial decisions."],

      ["Contact", "For questions about this disclaimer, contact support@festivemoney.com."]
    ]
  }
};

export function Legal({ page }) {
  const content = LEGAL[page];

  if (!content) return <NotFound />;

  return (
    <section className="section">
      <div className="wrap narrow legal">
        <span className="eyebrow">FESTIVEMONEY</span>

        <h1>{content.title}</h1>

        <p className="legal-intro">{content.intro}</p>

        {page === "contact" && <ContactInquiry />}

        <p className="legal-updated">
          Last updated: December 25, 2026
        </p>

        {content.sections.map(([heading, body]) => (
          <article className="legal-section" key={heading}>
            <h2>{heading}</h2>

            {body.split("\n").map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </article>
        ))}
      </div>
    </section>
  );
}

export function NotFound() {
  return (
    <section className="section center">
      <div className="wrap">
        <h1>404</h1>
        <p>Page not found.</p>
        <Link className="btn btn-primary" to="/">
          Back to Home
        </Link>
      </div>
    </section>
  );
}

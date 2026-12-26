
import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Layout from "./components/Layout.jsx";
import { Home, Category, Legal, NotFound } from "./pages/Pages.jsx";
import Admin from "./pages/Admin.jsx";
import { bySlug } from "./data/categories.js";

const SITE_URL = "https://festivemoney.com";

const PAGE_SEO = {
  "/": {
    title: "FestiveMoney | Explore and Compare Loan Options",
    description:
      "Explore personal, payday, installment, auto and debt consolidation loan information. Compare APR, fees and repayment terms before borrowing."
  },
  "/about": {
    title: "About FestiveMoney | Our Mission and Approach",
    description:
      "Learn about FestiveMoney, our financial education resources and our commitment to clear, transparent loan information."
  },
  "/contact": {
    title: "Contact FestiveMoney | Customer Support",
    description:
      "Contact FestiveMoney for general inquiries, website support, privacy requests and other questions."
  },
  "/privacy": {
    title: "Privacy Policy | FestiveMoney",
    description:
      "Read the FestiveMoney Privacy Policy to understand how information is collected, processed, stored and protected."
  },
  "/terms": {
    title: "Terms of Service | FestiveMoney",
    description:
      "Review the terms and conditions governing your access to and use of the FestiveMoney website."
  },
  "/disclaimer": {
    title: "Financial Disclaimer | FestiveMoney",
    description:
      "Understand the limitations of FestiveMoney's financial information, loan guides and third-party services."
  }
};

function setMeta(attribute, key, content) {
  let element = document.head.querySelector(
    `meta[${attribute}="${key}"]`
  );

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.setAttribute("content", content);
}

function SEO() {
  const location = useLocation();

  useEffect(() => {
    const pathname = location.pathname.replace(/\/+$/, "") || "/";
    const isAdmin = pathname === "/admin";
    const isNotFound =
      pathname !== "/" &&
      !PAGE_SEO[pathname] &&
      !pathname.startsWith("/loans/");

    let title = "FestiveMoney | Financial Information";
    let description =
      "Explore clear financial information and understand borrowing costs.";

    if (PAGE_SEO[pathname]) {
      title = PAGE_SEO[pathname].title;
      description = PAGE_SEO[pathname].description;
    }

    if (pathname.startsWith("/loans/")) {
      const slug = pathname.split("/")[2];
      const category = bySlug(slug);

      if (category) {
        title = `${category.title} | FestiveMoney`;

        description =
          `${category.desc} Understand APR, fees, eligibility and repayment terms before making a decision.`;
      } else {
        title = "Page Not Found | FestiveMoney";
      }
    }

    if (isAdmin || isNotFound) {
      title = isAdmin
        ? "Admin Dashboard | FestiveMoney"
        : "Page Not Found | FestiveMoney";
    }

    const canonicalUrl = `${SITE_URL}${pathname}`;

    document.title = title;

    setMeta(
      "name",
      "description",
      description
    );

    setMeta(
      "name",
      "robots",
      isAdmin || isNotFound
        ? "noindex, nofollow"
        : "index, follow, max-image-preview:large"
    );

    setMeta(
      "property",
      "og:title",
      title
    );

    setMeta(
      "property",
      "og:description",
      description
    );

    setMeta(
      "property",
      "og:url",
      canonicalUrl
    );

    setMeta(
      "name",
      "twitter:title",
      title
    );

    setMeta(
      "name",
      "twitter:description",
      description
    );

    let canonical = document.querySelector(
      'link[rel="canonical"]'
    );

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }

    canonical.href = canonicalUrl;

  }, [location.pathname]);

  return null;
}

export default function App() {
  return (
    <>
      <SEO />

      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />

          <Route
            path="/loans/:slug"
            element={<Category />}
          />

          <Route
            path="/about"
            element={<Legal page="about" />}
          />

          <Route
            path="/contact"
            element={<Legal page="contact" />}
          />

          <Route
            path="/privacy"
            element={<Legal page="privacy" />}
          />

          <Route
            path="/terms"
            element={<Legal page="terms" />}
          />

          <Route
            path="/disclaimer"
            element={<Legal page="disclaimer" />}
          />

          <Route
            path="/admin"
            element={<Admin />}
          />

          <Route
            path="*"
            element={<NotFound />}
          />
        </Route>
      </Routes>
    </>
  );
}

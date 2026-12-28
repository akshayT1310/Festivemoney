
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

function setCanonical(url) {
  let canonical = document.head.querySelector(
    'link[rel="canonical"]'
  );

  if (!canonical) {
    canonical = document.createElement("link");
    canonical.rel = "canonical";
    document.head.appendChild(canonical);
  }

  canonical.href = url;
}

function SEO() {
  const location = useLocation();

  useEffect(() => {
    const pathname =
      location.pathname.replace(/\/+$/, "") || "/";

    const isAdmin = pathname === "/admin";

    let title = "Page Not Found | FestiveMoney";
    let description =
      "The requested page could not be found on FestiveMoney.";

    let isValidPage = false;

    if (PAGE_SEO[pathname]) {
      title = PAGE_SEO[pathname].title;
      description = PAGE_SEO[pathname].description;
      isValidPage = true;
    }

    if (pathname.startsWith("/loans/")) {
      const slug = pathname.split("/")[2];
      const category = bySlug(slug);

      if (category && pathname.split("/").length === 3) {
        title = `${category.title} | FestiveMoney`;

        description =
          `${category.desc} Understand APR, fees, eligibility and repayment terms before making a decision.`;

        isValidPage = true;
      }
    }

    if (isAdmin) {
      title = "Admin Dashboard | FestiveMoney";
      description = "FestiveMoney administration dashboard.";
    }

    const shouldIndex = isValidPage && !isAdmin;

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
      shouldIndex
        ? "index, follow, max-image-preview:large"
        : "noindex, nofollow"
    );

    // Open Graph metadata
    setMeta("property", "og:type", "website");
    setMeta("property", "og:site_name", "FestiveMoney");
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", canonicalUrl);

    // Twitter metadata
    setMeta(
      "name",
      "twitter:card",
      "summary_large_image"
    );

    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);

    setCanonical(canonicalUrl);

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


import { useState, useEffect } from "react";
import {
  Link,
  NavLink,
  Outlet,
  useNavigate,
  useLocation
} from "react-router-dom";

import { Menu, X, TrendingUp, ArrowRight } from "lucide-react";
import { CATEGORIES } from "../data/categories.js";

export const Logo = () => (
  <Link to="/" className="logo">
    <span><TrendingUp size={20} /></span>
    Festive<b>Money</b>
  </Link>
);

export default function Layout() {
  const [open, setOpen] = useState(false);
  const nav = useNavigate();
  const location = useLocation();

  const links = [
    ["/", "Home"],
    ["/#categories", "Explore Loans"],
    ["/#how", "How It Works"],
    ["/about", "About Us"],
    ["/#faq", "FAQs"],
    ["/contact", "Contact"]
  ];

  // Automatically scroll to the selected homepage section
  useEffect(() => {
    if (location.hash && location.pathname === "/") {
      const id = location.hash.substring(1);

      const timer = setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }, 200);

      return () => clearTimeout(timer);
    }

    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [location.pathname, location.hash]);

  const handleNavClick = (event, path) => {
    setOpen(false);

    if (path.startsWith("/#")) {
      event.preventDefault();

      if (location.pathname !== "/") {
        nav(path);
      } else {
        const id = path.split("#")[1];

        document.getElementById(id)?.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });

        window.history.replaceState(null, "", path);
      }
    }
  };

  return (
    <>
      <header>
        <div className="wrap nav">
          <Logo />

          <nav className={open ? "open" : ""}>
            {links.map(([path, label]) => (
              <NavLink
                key={label}
                to={path}
                end={path === "/"}
                onClick={(event) => handleNavClick(event, path)}
              >
                {label}
              </NavLink>
            ))}
          </nav>

          <button
            className="btn btn-amber nav-cta"
            onClick={() => {
              setOpen(false);
              nav("/loans/payday-loans");
            }}
          >
            Get Started <ArrowRight size={16} />
          </button>

          <button
            className="burger"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer>
        <div className="wrap foot-grid">
          <div>
            <Logo />
            <p>
  Clear and simple information to help you explore your financial options.
  FestiveMoney is not a lender.
</p>
          </div>

          <div>
            <h4>Loan Categories</h4>
            {CATEGORIES.map(c => (
              <Link key={c.slug} to={`/loans/${c.slug}`}>
                {c.title}
              </Link>
            ))}
          </div>

          <div>
            <h4>Company</h4>
            <Link to="/about">About Us</Link>
            <Link to="/contact">Contact</Link>
          </div>

          <div>
            <h4>Legal</h4>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms & Conditions</Link>
            <Link to="/disclaimer">Disclaimer</Link>
          </div>
        </div>

        <div className="wrap disclosure">
          *Amounts, rates, eligibility and availability vary by provider and state.
          No approval, rate or funding time is guaranteed. Never share SSN,
          bank password or card number here.
        </div>

        <div className="wrap copy">
          © {new Date().getFullYear()} FestiveMoney. All rights reserved.
        </div>
      </footer>
    </>
  );
}

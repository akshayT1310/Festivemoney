
import { useState } from "react";
import { Send } from "lucide-react";
import styles from "./ContactInquiry.module.css";

export default function ContactInquiry() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    inquiryType: "General Inquiry",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess("");
    setError("");

    try {
      const response = await fetch("/api/contact-inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Submission failed.");
      }

      setSuccess("Your inquiry has been submitted successfully!");

      setForm({
        name: "",
        email: "",
        phone: "",
        inquiryType: "General Inquiry",
        message: "",
      });
    } catch (err) {
      setError(err.message || "Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className={styles.container}>
      <header className={styles.heading}>
        <span className="eyebrow">GET IN TOUCH</span>
        <h2>Send Us an Inquiry</h2>
        <p>
          Have a question or need assistance? Fill out the form
          and send us your message.
        </p>
      </header>

      <form onSubmit={handleSubmit}>
        <div className={styles.grid}>
          <label className={styles.field}>
            Full Name *
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              maxLength={100}
              required
            />
          </label>

          <label className={styles.field}>
            Email Address *
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
              maxLength={254}
              required
            />
          </label>

          <label className={styles.field}>
            Phone Number
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Enter your phone number"
              maxLength={25}
            />
          </label>

          <label className={styles.field}>
            Inquiry Type *
            <select
              name="inquiryType"
              value={form.inquiryType}
              onChange={handleChange}
              required
            >
              <option>General Inquiry</option>
              <option>Technical Support</option>
              <option>Partnership</option>
              <option>Privacy Request</option>
              <option>Other</option>
            </select>
          </label>
        </div>

        <label className={`${styles.field} ${styles.message}`}>
          Your Message *
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="How can we help you?"
            maxLength={3000}
            rows={5}
            required
          />
        </label>

        {success && (
          <p className={styles.success} role="status">{success}</p>
        )}

        {error && (
          <p className={styles.error} role="alert">{error}</p>
        )}

        <button
          type="submit"
          className={styles.submit}
          disabled={loading}
        >
          {loading ? "Submitting..." : "Submit Inquiry"}
          {!loading && <Send size={17} />}
        </button>
      </form>
    </section>
  );
}

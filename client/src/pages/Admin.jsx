
import { useEffect, useState } from "react";
import { adminFetch } from "../services/api.js";
import { CATEGORIES } from "../data/categories.js";

const API = "/api";

async function contactRequest(url, token, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      ...(options.headers || {}),
    },
  });

  const text = await response.text();
  let result = {};

  try {
    result = text ? JSON.parse(text) : {};
  } catch {
    throw new Error("Invalid server response. Check backend API.");
  }

  if (!response.ok || !result.success) {
    throw new Error(result.message || result.error || `Request failed (${response.status})`);
  }

  return result;
}

export default function Admin() {
  const [token, setToken] = useState(
    sessionStorage.getItem("fm_admin") || ""
  );

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const [stats, setStats] = useState(null);

  const [data, setData] = useState({
    leads: [],
    total: 0,
    pages: 1,
  });

  const [contactInquiries, setContactInquiries] = useState([]);
  const [contactLoading, setContactLoading] = useState(false);
  const [contactError, setContactError] = useState("");
  const [updatingId, setUpdatingId] = useState("");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [page, setPage] = useState(1);

  const [sel, setSel] = useState(null);

  async function login(e) {
    e.preventDefault();
    setError("");

    try {
      const response = await fetch(`${API}/admin/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const text = await response.text();
      let result = {};

      try {
        result = text ? JSON.parse(text) : {};
      } catch {
        throw new Error("Invalid server response.");
      }

      if (!response.ok) {
        throw new Error(result.error || "Login failed.");
      }

      sessionStorage.setItem("fm_admin", result.token);
      setToken(result.token);
    } catch (err) {
      setError(err.message);
    }
  }

  // Existing Leads and Stats loading
  useEffect(() => {
    if (!token) return;

    adminFetch(`${API}/admin/stats`, token)
      .then(setStats)
      .catch((err) => setError(err.message));

    adminFetch(
      `${API}/admin/leads?${new URLSearchParams({
        search,
        category,
        from,
        to,
        page,
      })}`,
      token
    )
      .then(setData)
      .catch((err) => setError(err.message));
  }, [token, search, category, from, to, page]);

  // Contact inquiries loading
  async function loadContactInquiries() {
    if (!token) return;

    setContactLoading(true);
    setContactError("");

    try {
      const result = await contactRequest(
        `${API}/admin/contact-inquiries`,
        token
      );

      setContactInquiries(result.inquiries || []);
    } catch (err) {
      setContactError(err.message);
    } finally {
      setContactLoading(false);
    }
  }

  useEffect(() => {
    loadContactInquiries();
  }, [token]);

  // Update inquiry status
  async function updateContactStatus(id, status) {
    setUpdatingId(id);
    setContactError("");

    try {
      const result = await contactRequest(
        `${API}/admin/contact-inquiries/${id}/status`,
        token,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ status }),
        }
      );

      setContactInquiries((previous) =>
        previous.map((inquiry) =>
          inquiry.id === id
            ? result.inquiry
            : inquiry
        )
      );
    } catch (err) {
      setContactError(err.message);
      loadContactInquiries();
    } finally {
      setUpdatingId("");
    }
  }

  function csv() {
    const rows = [
      ["Lead ID", "Category", "Name", "Email", "Phone", "ZIP", "Date", "Answers"],
      ...data.leads.map((l) => [
        l.leadId,
        l.category,
        l.name,
        l.email,
        l.phone,
        l.zip,
        new Date(l.createdAt).toLocaleString(),
        JSON.stringify(l.answers),
      ]),
    ];

    const a = document.createElement("a");

    a.href = URL.createObjectURL(
      new Blob(
        [
          rows
            .map((r) =>
              r.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",")
            )
            .join("\n"),
        ],
        { type: "text/csv" }
      )
    );

    a.download = "festivemoney-leads.csv";
    a.click();
    URL.revokeObjectURL(a.href);
  }

  function contactCsv() {
    const rows = [
      ["Name", "Email", "Phone", "Inquiry Type", "Message", "Status", "Date"],
      ...contactInquiries.map((item) => [
        item.name,
        item.email,
        item.phone,
        item.inquiry_type,
        item.message,
        item.status,
        new Date(item.created_at).toLocaleString(),
      ]),
    ];

    const csvContent = rows
      .map((row) =>
        row.map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const url = URL.createObjectURL(
      new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
    );

    const a = document.createElement("a");
    a.href = url;
    a.download = "festivemoney-contact-inquiries.csv";
    a.click();

    URL.revokeObjectURL(url);
  }

  function signOut() {
    sessionStorage.removeItem("fm_admin");
    setToken("");
  }

  if (!token) {
    return (
      <section className="section">
        <div className="wrap narrow">
          <form className="form-card" onSubmit={login}>
            <h2>Admin Login</h2>

            <label>
              Email
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>

            <label>
              Password
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </label>

            {error && <p className="error">{error}</p>}

            <button className="btn btn-primary">
              Sign In
            </button>
          </form>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="wrap">

        {/* Dashboard Header */}
        <div className="admin-head">
          <h1>Admin Dashboard</h1>

          <div>
            <button className="btn btn-ghost" onClick={csv}>
              Export Leads CSV
            </button>

            <button className="btn btn-ghost" onClick={signOut}>
              Sign Out
            </button>
          </div>
        </div>

        {error && <p className="error">{error}</p>}

        {/* Existing Lead Statistics */}
        <div className="stat-grid">
          <article>
            <b>{stats?.total ?? 0}</b>
            <span>Total Leads</span>
          </article>

          {CATEGORIES.map((c) => (
            <article key={c.slug}>
              <b>
                {stats?.byCategory?.find((x) => x._id === c.slug)?.count || 0}
              </b>
              <span>{c.title}</span>
            </article>
          ))}
        </div>

        {/* Existing Leads Section */}
        <h2>Loan Leads</h2>

        <div className="filters">
          <input
            placeholder="Search name, email or phone"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />

          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setPage(1);
            }}
          >
            <option value="">All categories</option>

            {CATEGORIES.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.title}
              </option>
            ))}
          </select>

          <input
            type="date"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
          />

          <input
            type="date"
            value={to}
            onChange={(e) => setTo(e.target.value)}
          />
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Lead</th>
                <th>Category</th>
                <th>Contact</th>
                <th>ZIP</th>
                <th>Date</th>
                <th></th>
              </tr>
            </thead>

            <tbody>
              {data.leads.map((l) => (
                <tr key={l._id}>
                  <td>
                    <b>{l.name}</b>
                    <small>{l.leadId}</small>
                  </td>

                  <td>{l.category}</td>

                  <td>
                    {l.email}
                    <small>{l.phone}</small>
                  </td>

                  <td>{l.zip}</td>

                  <td>
                    {new Date(l.createdAt).toLocaleDateString()}
                  </td>

                  <td>
                    <button
                      className="btn btn-ghost"
                      onClick={() => setSel(l)}
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}

              {!data.leads.length && (
                <tr>
                  <td colSpan="6">No leads found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="pager">
          <button
            disabled={page <= 1}
            onClick={() => setPage(page - 1)}
          >
            ← Prev
          </button>

          <span>
            Page {page} of {data.pages || 1} · {data.total} leads
          </span>

          <button
            disabled={page >= data.pages}
            onClick={() => setPage(page + 1)}
          >
            Next →
          </button>
        </div>

        {/* Existing Lead Details Modal */}
        {sel && (
          <div className="modal" onClick={() => setSel(null)}>
            <div
              className="modal-card"
              onClick={(e) => e.stopPropagation()}
            >
              <h3>
                {sel.name} · {sel.leadId}
              </h3>

              <p>
                {sel.category} · {sel.email} · {sel.phone} · ZIP {sel.zip}
              </p>

              <dl>
                {Object.entries(sel.answers || {}).map(([k, v]) => (
                  <div key={k}>
                    <dt>{k.replace(/_/g, " ")}</dt>
                    <dd>{String(v)}</dd>
                  </div>
                ))}
              </dl>

              <button
                className="btn btn-primary"
                onClick={() => setSel(null)}
              >
                Close
              </button>
            </div>
          </div>
        )}

        {/* Contact Inquiries Section */}
        <div className="contact-admin-section">

          <div className="admin-head">
            <div>
              <h2>Contact Inquiries</h2>
              <p>
                Messages received through the Contact Us form.
              </p>
            </div>

            <div>
              <button
                className="btn btn-ghost"
                onClick={loadContactInquiries}
                disabled={contactLoading}
              >
                {contactLoading ? "Loading..." : "Refresh"}
              </button>

              <button
                className="btn btn-ghost"
                onClick={contactCsv}
                disabled={!contactInquiries.length}
              >
                Export CSV
              </button>
            </div>
          </div>

          <div className="stat-grid">
            <article>
              <b>{contactInquiries.length}</b>
              <span>Total Inquiries</span>
            </article>

            <article>
              <b>
                {contactInquiries.filter((i) => i.status === "new").length}
              </b>
              <span>New</span>
            </article>

            <article>
              <b>
                {contactInquiries.filter((i) => i.status === "in_progress").length}
              </b>
              <span>In Progress</span>
            </article>

            <article>
              <b>
                {contactInquiries.filter((i) => i.status === "resolved").length}
              </b>
              <span>Resolved</span>
            </article>
          </div>

          {contactError && (
            <p className="error">{contactError}</p>
          )}

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Contact</th>
                  <th>Inquiry Type</th>
                  <th>Message</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {contactInquiries.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <b>{item.name}</b>
                    </td>

                    <td>
                      {item.email}
                      <small>{item.phone || "No phone"}</small>
                    </td>

                    <td>{item.inquiry_type}</td>

                    <td>
                      <details>
                        <summary>View Message</summary>
                        <p style={{ whiteSpace: "pre-wrap" }}>
                          {item.message}
                        </p>
                      </details>
                    </td>

                    <td>
                      {new Date(item.created_at).toLocaleString()}
                    </td>

                    <td>
                      <select
                        value={item.status}
                        disabled={updatingId === item.id}
                        onChange={(e) =>
                          updateContactStatus(item.id, e.target.value)
                        }
                      >
                        <option value="new">New</option>
                        <option value="in_progress">In Progress</option>
                        <option value="resolved">Resolved</option>
                      </select>

                      {updatingId === item.id && (
                        <small>Updating...</small>
                      )}
                    </td>
                  </tr>
                ))}

                {!contactLoading && !contactInquiries.length && (
                  <tr>
                    <td colSpan="6">
                      No contact inquiries found.
                    </td>
                  </tr>
                )}

                {contactLoading && (
                  <tr>
                    <td colSpan="6">Loading contact inquiries...</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

        </div>
      </div>
    </section>
  );
}

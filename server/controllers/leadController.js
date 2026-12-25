
import { supabase } from "../config/supabase.js";
import { LEAD_TABLE, createLeadData } from "../models/Lead.js";

const CATS = [
  "payday-loans",
  "auto-insurance",
  "health-insurance",
  "debt-consolidation",
  "mortgage-refinance",
  "home-insurance",
];

const logSupabaseError = (label, error) => {
  console.error(label, {
    message: error?.message,
    code: error?.code,
    details: error?.details,
    hint: error?.hint,
  });
};

const shape = (r) => ({
  _id: r.id,
  leadId: r.lead_id,
  category: r.category,
  answers: r.answers,
  name: r.name,
  email: r.email,
  phone: r.phone,
  zip: r.zip,
  consent: r.consent,
  createdAt: r.created_at,
});

// CREATE LEAD
export async function createLead(req, res) {
  try {
    const {
      category,
      answers,
      name,
      email,
      phone,
      zip,
      consent,
    } = req.body || {};

    // Category and answers validation
    if (
      !CATS.includes(category) ||
      !answers ||
      typeof answers !== "object" ||
      Array.isArray(answers) ||
      !Object.keys(answers).length
    ) {
      return res.status(400).json({
        success: false,
        error: "Invalid submission",
      });
    }

    // Contact information validation
    if (
      typeof name !== "string" ||
      !name.trim() ||
      typeof email !== "string" ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      typeof phone !== "string" ||
      phone.replace(/\D/g, "").length < 10 ||
      typeof zip !== "string" ||
      !/^\d{5}$/.test(zip.trim())
    ) {
      return res.status(400).json({
        success: false,
        error: "Valid name, email, phone and ZIP required",
      });
    }

    // Consent validation
    if (consent !== true) {
      return res.status(400).json({
        success: false,
        error: "Consent required",
      });
    }

    const lead_id =
      "FM-" +
      Date.now().toString(36).toUpperCase() +
      Math.random().toString(36).slice(2, 6).toUpperCase();

    const leadData = createLeadData({
      category,
      answers,
      name,
      email,
      phone,
      zip,
      consent,
    });

    const { data, error } = await supabase
      .from(LEAD_TABLE)
      .insert({
        lead_id,
        ...leadData,
      })
      .select()
      .single();

    if (error) {
      logSupabaseError("SUPABASE INSERT ERROR:", error);

      return res.status(500).json({
        success: false,
        error: "Could not save lead. Please try again.",
      });
    }

    return res.status(201).json({
      success: true,
      saved: true,
      leadId: data.lead_id,
    });

  } catch (error) {
    logSupabaseError("CREATE LEAD ERROR:", error);

    return res.status(500).json({
      success: false,
      error: "Could not save. Try again.",
    });
  }
}

// GET ALL LEADS
export async function listLeads(req, res) {
  try {
    const {
      search = "",
      category = "",
      from = "",
      to = "",
      page = 1,
    } = req.query;

    const limit = 10;
    const currentPage = Math.max(1, parseInt(page, 10) || 1);

    let query = supabase
      .from(LEAD_TABLE)
      .select("*", { count: "exact" })
      .order("created_at", { ascending: false });

    if (category && CATS.includes(category)) {
      query = query.eq("category", category);
    }

    if (search) {
      const s = String(search).replace(/[%_,()]/g, "");

      query = query.or(
        `name.ilike.%${s}%,email.ilike.%${s}%,phone.ilike.%${s}%`
      );
    }

    if (from) {
      query = query.gte("created_at", from);
    }

    if (to) {
      query = query.lte("created_at", `${to}T23:59:59.999Z`);
    }

    const { data, count, error } = await query.range(
      (currentPage - 1) * limit,
      currentPage * limit - 1
    );

    if (error) {
      logSupabaseError("SUPABASE LIST LEADS ERROR:", error);

      return res.status(500).json({
        success: false,
        error: "Could not fetch leads",
      });
    }

    return res.json({
      success: true,
      leads: (data || []).map(shape),
      total: count || 0,
      pages: Math.ceil((count || 0) / limit),
      page: currentPage,
    });

  } catch (error) {
    logSupabaseError("LIST LEADS ERROR:", error);

    return res.status(500).json({
      success: false,
      error: "Could not fetch leads",
    });
  }
}

// DASHBOARD STATISTICS
export async function stats(req, res) {
  try {
    const { data, error } = await supabase
      .from(LEAD_TABLE)
      .select(
        "id,lead_id,category,answers,name,email,phone,zip,consent,created_at"
      )
      .order("created_at", { ascending: false });

    if (error) {
      logSupabaseError("SUPABASE STATS ERROR:", error);

      return res.status(500).json({
        success: false,
        error: "Could not fetch statistics",
      });
    }

    const counts = {};

    (data || []).forEach((lead) => {
      counts[lead.category] = (counts[lead.category] || 0) + 1;
    });

    return res.json({
      success: true,
      total: (data || []).length,
      byCategory: Object.entries(counts).map(
        ([_id, count]) => ({ _id, count })
      ),
      recent: (data || []).slice(0, 5).map(shape),
    });

  } catch (error) {
    logSupabaseError("STATS ERROR:", error);

    return res.status(500).json({
      success: false,
      error: "Could not fetch statistics",
    });
  }
}

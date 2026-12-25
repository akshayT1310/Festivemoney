
import { supabase } from "../config/supabase.js";

const ALLOWED_TYPES = [
  "General Inquiry",
  "Technical Support",
  "Partnership",
  "Privacy Request",
  "Other",
];

const ALLOWED_STATUSES = ["new", "in_progress", "resolved"];

export const createContactInquiry = async (req, res) => {
  try {
    const {
      name,
      email,
      phone = "",
      inquiryType = "General Inquiry",
      message,
    } = req.body || {};

    const cleanName = typeof name === "string" ? name.trim() : "";
    const cleanEmail = typeof email === "string"
      ? email.trim().toLowerCase()
      : "";
    const cleanPhone = typeof phone === "string" ? phone.trim() : "";
    const cleanMessage = typeof message === "string" ? message.trim() : "";

    if (!cleanName || !cleanEmail || !cleanMessage) {
      return res.status(400).json({
        success: false,
        message: "Name, email and message are required.",
      });
    }

    if (cleanName.length > 100 || cleanEmail.length > 254) {
      return res.status(400).json({
        success: false,
        message: "Name or email is too long.",
      });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    if (cleanPhone.length > 25 || cleanMessage.length > 3000) {
      return res.status(400).json({
        success: false,
        message: "Phone or message exceeds the allowed length.",
      });
    }

    if (!ALLOWED_TYPES.includes(inquiryType)) {
      return res.status(400).json({
        success: false,
        message: "Invalid inquiry type.",
      });
    }

    const { data, error } = await supabase
      .from("contact_inquiries")
      .insert({
        name: cleanName,
        email: cleanEmail,
        phone: cleanPhone || null,
        inquiry_type: inquiryType,
        message: cleanMessage,
      })
      .select("id")
      .single();

   if (error) {
  console.error("CONTACT_INQUIRY_SUPABASE_ERROR:", {
    message: error.message,
    code: error.code,
    details: error.details,
    hint: error.hint,
  });

  return res.status(500).json({
    success: false,
    message: "Could not save your inquiry. Please try again.",
  });
}

    return res.status(201).json({
      success: true,
      message: "Your inquiry has been submitted successfully.",
      inquiryId: data.id,
    });
  } catch (error) {
    console.error("Create contact inquiry error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

export const listContactInquiries = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("contact_inquiries")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(200);

    if (error) {
      console.error("Contact inquiry fetch error:", error.message);

      return res.status(500).json({
        success: false,
        message: "Could not fetch contact inquiries.",
      });
    }

    return res.json({
      success: true,
      inquiries: data || [],
    });
  } catch (error) {
    console.error("List contact inquiries error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

export const updateContactInquiryStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body || {};

    if (!id || !ALLOWED_STATUSES.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid inquiry ID or status.",
      });
    }

    const { data, error } = await supabase
      .from("contact_inquiries")
      .update({
        status,
        updated_at: new Date().toISOString(),
      })
      .eq("id", id)
      .select("*")
      .single();

    if (error) {
      console.error("Contact inquiry update error:", error.message);

      return res.status(404).json({
        success: false,
        message: "Inquiry not found or could not be updated.",
      });
    }

    return res.json({
      success: true,
      message: "Inquiry status updated successfully.",
      inquiry: data,
    });
  } catch (error) {
    console.error("Update contact inquiry error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};


export const LEAD_TABLE = "leads";

export const createLeadData = ({
  category,
  answers,
  name,
  email,
  phone,
  zip,
  consent,
}) => ({
  category,
  answers,
  name: name.trim(),
  email: email.toLowerCase().trim(),
  phone: phone.trim(),
  zip: zip.trim(),
  consent,
});

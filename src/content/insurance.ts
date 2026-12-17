/** Private health insurance & corporate partners (from the introduction document). */
export const insurers = [
  "Premier Health Insurance",
  "Nationwide Health Insurance",
  "Apex Health Insurance",
  "Glico Health Insurance",
  "Acacia Health Insurance",
  "ABSA Third Party Agreement (Glico and Acacia)",
] as const;

/** Options shown in the appointment form. */
export const insuranceOptions = [
  ...insurers,
  "NHIS", // TODO(client): confirm whether NHIS is accepted; remove if not.
  "Corporate / company arrangement",
  "Self-pay (cash / mobile money)",
  "Not sure",
] as const;

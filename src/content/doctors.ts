/**
 * Doctors & specialists.
 *
 * TODO(client): EVERY ENTRY BELOW IS A PLACEHOLDER. Replace names, titles and
 * clinics with real staff, and add photos to /public/images/doctors/
 * (square, ~400x400, WebP, under 40 KB) then set `photo`.
 */
export interface Doctor {
  id: string;
  name: string;
  title: string;
  specialty: string;
  /** Service slugs this doctor runs / works in. */
  clinics: string[];
  /** e.g. "/images/doctors/jane-doe.webp". Omit to show initials avatar. */
  photo?: string;
  bio?: string;
}

export const doctorsArePlaceholders = true; // TODO(client): set false once real.

export const doctors: Doctor[] = [
  {
    id: "medical-director",
    name: "Dr. [Name to confirm]",
    title: "Medical Director",
    specialty: "General Practice & Inpatient Care",
    clinics: ["primary-care"],
  },
  {
    id: "physician-specialist",
    name: "Dr. [Name to confirm]",
    title: "Physician Specialist",
    specialty: "Internal Medicine: Diabetes & Hypertension",
    clinics: ["internal-medicine"],
  },
  {
    id: "gynaecologist",
    name: "Dr. [Name to confirm]",
    title: "Obstetrician & Gynaecologist",
    specialty: "Women's Health",
    clinics: ["gynaecology", "ultrasound-ecg"],
  },
  {
    id: "urologist",
    name: "Dr. [Name to confirm]",
    title: "Consultant Urologist",
    specialty: "Urology",
    clinics: ["urology"],
  },
  {
    id: "neurologist",
    name: "Dr. [Name to confirm]",
    title: "Neurologist",
    specialty: "Neurological Services",
    clinics: ["neurology"],
  },
  {
    id: "paediatrician",
    name: "Dr. [Name to confirm]",
    title: "Paediatrician",
    specialty: "Child Health",
    clinics: ["paediatrics"],
  },
  {
    id: "dietitian",
    name: "[Name to confirm]",
    title: "Registered Dietitian",
    specialty: "Clinical Nutrition",
    clinics: ["dietetics"],
  },
  {
    id: "physiotherapist",
    name: "[Name to confirm]",
    title: "Physiotherapist",
    specialty: "Rehabilitation",
    clinics: ["physiotherapy"],
  },
];

export const doctorsForService = (slug: string) => doctors.filter((d) => d.clinics.includes(slug));

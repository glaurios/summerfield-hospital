/**
 * Services offered. Names/groupings come from the introduction document
 * (and "Medical Screening" from the hospital signboard).
 * Detail copy is intentionally plain; TODO(client): review wording.
 */
export type ServiceCategory = "full-time" | "appointment" | "support";

export type IconKey =
  | "stethoscope"
  | "baby"
  | "eye"
  | "activity"
  | "smile"
  | "heart-pulse"
  | "apple"
  | "droplet"
  | "venus"
  | "brain"
  | "pill"
  | "microscope"
  | "scan"
  | "clipboard";

export interface Service {
  slug: string;
  name: string;
  /** Used in <title>: "<seoName> in Kumasi | Summerfield Medical Centre" */
  seoName: string;
  category: ServiceCategory;
  icon: IconKey;
  summary: string;
  body: string[];
  highlights: string[];
}

export const categoryLabels: Record<ServiceCategory, { title: string; blurb: string }> = {
  "full-time": {
    title: "Full-time services",
    blurb: "Available every day. Walk in. No appointment needed.",
  },
  appointment: {
    title: "Specialist clinics (by appointment)",
    blurb: "Book ahead. See the clinic schedule for which days each clinic runs.",
  },
  support: {
    title: "Clinical support services",
    blurb: "Pharmacy, laboratory, imaging and screening on site.",
  },
};

export const services: Service[] = [
  // ---------- Full-time ----------
  {
    slug: "primary-care",
    name: "Primary Care with Inpatient Services",
    seoName: "24/7 Primary Care & Inpatient Hospital",
    category: "full-time",
    icon: "stethoscope",
    summary: "Open 24 hours a day, 7 days a week, with admission when you need it.",
    body: [
      "Our 24/7 primary care practice is the front door to Summerfield. Our doctors and nurses see patients day and night for illness, injuries and general health concerns, so you never have to wait for 'opening hours'.",
      "When closer monitoring is needed, we admit patients to our inpatient ward, where our team provides round-the-clock nursing and medical care.",
    ],
    highlights: [
      "Open 24/7, including weekends and holidays",
      "Inpatient admission and ward care",
      "Supported by on-site pharmacy, laboratory and scans",
    ],
  },
  {
    slug: "paediatrics",
    name: "Paediatrics",
    seoName: "Paediatrics (Children's Doctor)",
    category: "full-time",
    icon: "baby",
    summary: "Healthcare for infants and children.",
    body: [
      "We care for babies, children and teenagers: from fevers, coughs and stomach upsets to growth checks and follow-up after illness.",
      "Our team takes time to explain what's happening and how to care for your child at home.",
    ],
    highlights: ["Care for newborns to teens", "Child-friendly, patient team", "Available every day"],
  },
  {
    slug: "eye-care",
    name: "Eye Care",
    seoName: "Eye Clinic",
    category: "full-time",
    icon: "eye",
    summary: "Care for your eyes and vision.",
    body: [
      "Our eye care service checks and treats common eye and vision problems, from red or itchy eyes to changes in your sight.",
    ],
    highlights: ["Eye and vision checks", "Treatment of common eye conditions", "Referral when specialist care is needed"],
  },
  {
    slug: "physiotherapy",
    name: "Physiotherapy",
    seoName: "Physiotherapy",
    category: "full-time",
    icon: "activity",
    summary: "Support for movement, pain relief and recovery.",
    body: [
      "Our physiotherapists help you recover movement and strength after injury, surgery or illness, and manage back, neck and joint pain.",
    ],
    highlights: ["Back, neck and joint pain", "Rehabilitation after injury or stroke", "Personal exercise plans"],
  },
  {
    slug: "dental-services",
    name: "Dental Services",
    seoName: "Dental Clinic",
    category: "full-time",
    icon: "smile",
    summary: "Care for your teeth and gums.",
    body: [
      "From check-ups and cleaning to treating toothache and gum problems, our dental team looks after your oral health.",
    ],
    highlights: ["Dental check-ups and cleaning", "Toothache and gum treatment", "Advice on oral hygiene"],
  },

  // ---------- Appointment clinics ----------
  {
    slug: "internal-medicine",
    name: "Internal Medicine (Diabetes & Hypertension Clinic)",
    seoName: "Diabetes & Hypertension Clinic",
    category: "appointment",
    icon: "heart-pulse",
    summary: "Specialised care for diabetes, high blood pressure and other adult conditions.",
    body: [
      "Our internal medicine clinic focuses on long-term conditions, especially diabetes and hypertension. We help you understand your condition, adjust treatment and prevent complications.",
    ],
    highlights: ["Diabetes review and monitoring", "Blood pressure management", "Long-term follow-up"],
  },
  {
    slug: "dietetics",
    name: "Dietetics Clinic",
    seoName: "Dietitian & Nutrition Clinic",
    category: "appointment",
    icon: "apple",
    summary: "Nutrition advice for healthy living and medical conditions.",
    body: [
      "Our dietitian gives practical, local-food-based nutrition plans for weight management, diabetes, high blood pressure, pregnancy and recovery.",
    ],
    highlights: ["Personal meal plans", "Weight management", "Diet for diabetes & hypertension"],
  },
  {
    slug: "urology",
    name: "Urology Clinic",
    seoName: "Urology Clinic",
    category: "appointment",
    icon: "droplet",
    summary: "Care for the urinary tract and men's health.",
    body: [
      "Our urology clinic assesses and treats conditions of the kidneys, bladder and prostate, including urinary problems and men's health concerns.",
    ],
    highlights: ["Prostate and urinary problems", "Men's health", "Specialist consultation"],
  },
  {
    slug: "gynaecology",
    name: "Gynaecology Clinic (Women's Health)",
    seoName: "Gynaecology Clinic (Women's Health)",
    category: "appointment",
    icon: "venus",
    summary: "Women's health care in a private, respectful setting.",
    body: [
      "Our gynaecology clinic looks after women's health at every stage of life, including menstrual problems, fertility concerns and general reproductive health.",
    ],
    highlights: ["Menstrual and reproductive health", "Fertility consultations", "Private, respectful care"],
  },
  {
    slug: "neurology",
    name: "Neurological Services",
    seoName: "Neurology Clinic",
    category: "appointment",
    icon: "brain",
    summary: "Assessment and care for the brain and nervous system.",
    body: [
      "Our neurological services assess and manage conditions such as headaches, seizures, stroke follow-up, numbness and weakness.",
    ],
    highlights: ["Headache and seizure care", "Stroke follow-up", "Specialist neurological review"],
  },

  // ---------- Clinical support ----------
  {
    slug: "pharmacy",
    name: "On-site Pharmacy",
    seoName: "Pharmacy",
    category: "support",
    icon: "pill",
    summary: "Well stocked with quality drugs.",
    body: ["Collect your prescriptions before you leave. Our on-site pharmacy is well stocked with quality medicines."],
    highlights: ["Quality medicines", "Pharmacist advice", "Collect before you leave"],
  },
  {
    slug: "laboratory",
    name: "Laboratory",
    seoName: "Medical Laboratory",
    category: "support",
    icon: "microscope",
    summary: "On-site tests for fast, accurate diagnosis.",
    body: ["Our laboratory runs routine and specialised tests on site, so your doctor gets results quickly."],
    highlights: ["Blood and urine tests", "Fast results to your doctor", "Accurate, quality-controlled testing"],
  },
  {
    slug: "ultrasound-ecg",
    name: "4D/3D Ultrasound Scan & ECG",
    seoName: "4D/3D Ultrasound Scan & ECG",
    category: "support",
    icon: "scan",
    summary: "Modern imaging and heart tracing on site.",
    body: ["We offer 4D/3D ultrasound scans, including pregnancy scans, and ECG (heart tracing)."],
    highlights: ["4D/3D pregnancy scans", "Abdominal and pelvic scans", "ECG heart tracing"],
  },
  {
    slug: "medical-screening",
    name: "Medical Screening",
    seoName: "Medical Screening & Pre-employment Medicals",
    category: "support",
    icon: "clipboard",
    summary: "Annual check-ups and pre-employment screening for individuals and organisations.",
    body: [
      "We offer annual medical screening for individuals and organisations, and pre-employment screening for companies.",
    ],
    highlights: ["Annual health check-ups", "Pre-employment medicals", "Corporate screening packages"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const servicesByCategory = (c: ServiceCategory) => services.filter((s) => s.category === c);

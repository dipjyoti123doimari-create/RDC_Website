/**
 * Company profile content — facts, vision, values, capabilities.
 * Sourced from rdc.in About / Capabilities pages (AUDIT_REPORT.md, Section 5).
 */

export const companyFacts = [
  { value: "1993", label: "Pioneering commercial RMC in India since" },
  { value: "140+", label: "RMC plants across India" },
  { value: "#2", label: "RMC company by revenue (FY2025)" },
  { value: "18+", label: "Specialty concrete solutions" },
];

export const fleet = [
  { value: "67", label: "Company-owned transit mixers" },
  { value: "928", label: "Leased transit mixers" },
  { value: "32", label: "Company-owned concrete pumps" },
  { value: "148", label: "Leased concrete pumps" },
];

export const vision =
  "To attain a leadership position in providing quality concrete solutions on time, creating customer delight.";

/** IDEPOST values framework. */
export const values = [
  { letter: "I", title: "Integrity", note: "Doing what is right, always." },
  {
    letter: "D",
    title: "Dedication, Commitment & Teamwork",
    note: "Delivering together on our promises.",
  },
  { letter: "E", title: "Empathy & Care", note: "For our people and customers." },
  { letter: "P", title: "Positivity", note: "A can-do, solutions-first mindset." },
  {
    letter: "O",
    title: "Ownership, Accountability & Responsiveness",
    note: "Owning outcomes end to end.",
  },
  { letter: "S", title: "Safety", note: "Non-negotiable, everywhere we operate." },
  {
    letter: "T",
    title: "Trust & Innovation to Excel",
    note: "Earning trust through continuous improvement.",
  },
];

export const leadership = [
  {
    name: "Anil Banchhor",
    role: "Managing Director & CEO",
    bio: "Leads RDC Concrete with over a decade of leadership across the ready-mixed concrete and construction sectors, driving the company's digital-precision strategy and pan-India growth.",
  },
];

export const accolades = [
  "Great Place to Work® certified — 5th consecutive year",
  "Ranked among Top 50 Mid-size Workplaces",
  "Most RDC plants are Quality Council of India (QCI) certified",
  "Member, BIS Codal Committee CED 2.2",
];

export type Capability = {
  slug: string;
  title: string;
  summary: string;
  points: string[];
};

export const capabilities: Capability[] = [
  {
    slug: "operations",
    title: "Operations",
    summary:
      "Fully automated, computerised batching plants with real-time GPS-tracked logistics linked to production and accounting systems.",
    points: [
      "Batching plants with capacities from 30 to 120 m³/hour",
      "Real-time GPS tracking of transit mixers, pumps and equipment",
      "Logistics linked directly to production and accounting systems",
      "Pan-India footprint of 140+ plants",
    ],
  },
  {
    slug: "quality",
    title: "Quality Assurance / Control",
    summary:
      "Technical capability as a core competency — mixes designed to Indian Standards in well-equipped laboratories, with independent third-party certification.",
    points: [
      "Mix designs compliant with Indian Standards",
      "Most plants are Quality Council of India (QCI) certified",
      "Member of the BIS Codal Committee CED 2.2",
      "Experienced engineers and well-equipped laboratories",
    ],
  },
  {
    slug: "people",
    title: "People",
    summary:
      "A unique, head-office-controlled training system and a strong culture of internal growth and engagement.",
    points: [
      "One-year classroom and on-the-job training for new engineers",
      "'Deeksha' company-wide e-learning platform",
      "Assessments with partners such as Thomas International and DDI",
      "75% of senior vacancies filled through internal promotion",
    ],
  },
  {
    slug: "service",
    title: "Service",
    summary:
      "Hands-on teams with international experience, strategically located plants, and end-to-end customer support through every pour.",
    points: [
      "International experience across RMC and precast concrete",
      "Strategically located plants and an extensive mixer fleet",
      "Trained pumping crews for efficient placement",
      "Site management and customer education on pour guidelines",
    ],
  },
  {
    slug: "digitization",
    title: "Digitization",
    summary:
      "RDC is a proud paperless company (except where customers require paper), running on in-house digital systems across the value chain.",
    points: [
      "RDCTRAK — real-time tracking of mixers, pumps and equipment",
      "ERP-integrated batching plants and logistics",
      "Online weighbridges with automated weighment-slip emails",
      "GPRS energy metering, Sales Force app, and full HRIS platform",
    ],
  },
];

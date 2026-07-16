/**
 * Site navigation — single source of truth.
 *
 * Derived from the current rdc.in information architecture (see AUDIT_REPORT.md,
 * Section 3). Legacy `.php?id=` routes are mapped to clean slugs to be built out
 * in later phases; every business section from the current site is preserved here.
 */

export type NavLink = {
  label: string;
  href: string;
  /** External links open in a new tab. */
  external?: boolean;
};

export type NavItem = NavLink & {
  children?: NavLink[];
};

export const primaryNav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    href: "/about",
    children: [
      { label: "Company Profile", href: "/about" },
      { label: "Investor Relations", href: "/investor-relations" },
    ],
  },
  {
    label: "Products & Services",
    href: "/products",
    children: [
      { label: "Ready Mixed Concrete", href: "/ready-mixed-concrete" },
      { label: "Transport & Pumping", href: "/transport-and-pumping" },
      { label: "Technical Services", href: "/technical-services" },
      { label: "FAQs", href: "/faqs" },
    ],
  },
  {
    label: "Capabilities",
    href: "/capabilities",
    children: [
      { label: "Operations", href: "/operations" },
      { label: "Quality Assurance / Control", href: "/quality" },
      { label: "People", href: "/people" },
      { label: "Service", href: "/service" },
      { label: "Digitization", href: "/digitization" },
    ],
  },
  {
    label: "CSR",
    href: "/csr",
    children: [
      { label: "CSR Policy", href: "/csr-policy" },
      { label: "CSR Activities", href: "/csr-activities" },
    ],
  },
  { label: "Careers", href: "/careers" },
  { label: "Suppliers", href: "/suppliers" },
  {
    label: "Media",
    href: "/media",
    children: [{ label: "Company News", href: "/media" }],
  },
  { label: "Contact", href: "/contact" },
];

export const investorRelationsNav: NavLink[] = [
  { label: "Capital Market Disclosures", href: "/investor-relations/capital-market-disclosures" },
  { label: "Material Creditors", href: "/investor-relations/material-creditors" },
  { label: "Financial Statements of Subsidiaries", href: "/investor-relations/financial-statements" },
  { label: "Material Contracts", href: "/investor-relations/material-contracts" },
  { label: "Industry Report", href: "/investor-relations/industry-report" },
  { label: "Governance & Policies", href: "/investor-relations/governance" },
];

export const footerNav: { heading: string; links: NavLink[] }[] = [
  {
    heading: "Company",
    links: [
      { label: "Home", href: "/" },
      { label: "Company Profile", href: "/about" },
      { label: "Investor Relations", href: "/investor-relations" },
      { label: "CSR Policy", href: "/csr-policy" },
      { label: "CSR Activities", href: "/csr-activities" },
      { label: "Careers", href: "/careers" },
      { label: "Suppliers", href: "/suppliers" },
      { label: "Company News", href: "/media" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "Products & Services",
    links: [
      { label: "Ready Mixed Concrete", href: "/ready-mixed-concrete" },
      { label: "Transport & Pumping", href: "/transport-and-pumping" },
      { label: "Technical Services", href: "/technical-services" },
      { label: "FAQs", href: "/faqs" },
    ],
  },
  {
    heading: "Capabilities",
    links: [
      { label: "Operations", href: "/operations" },
      { label: "Quality Assurance / Control", href: "/quality" },
      { label: "People", href: "/people" },
      { label: "Service", href: "/service" },
      { label: "Digitization", href: "/digitization" },
    ],
  },
];

export const legalNav: NavLink[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Useful Links", href: "/useful-links" },
  { label: "Sitemap", href: "/sitemap" },
];

export const socialLinks: NavLink[] = [
  { label: "Facebook", href: "https://www.facebook.com/pages/RDC-Concrete-India-Pvt-Ltd/102161086538066", external: true },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/rdc-concrete-india-pvt-ltd", external: true },
  { label: "YouTube", href: "https://www.youtube.com/rdcconcrete", external: true },
  { label: "Instagram", href: "https://www.instagram.com/rdc.concrete", external: true },
];

export const companyContact = {
  name: "RDC Concrete (India) Limited",
  address:
    "7th Floor, Thane One Corporate IT Park, DIL Complex, Ghodbunder Road, Thane (West), 400 610",
  phone: "022-6789 6789",
  mobile: "+91 82918 91155",
  cin: "U74999MH1993PLC172842",
  emails: {
    customerCare: "customercare@rdc.in",
    sales: "sales@rdc.in",
    careers: "careers@rdc.in",
  },
};

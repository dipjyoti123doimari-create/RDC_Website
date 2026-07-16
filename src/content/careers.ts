/**
 * Open roles.
 *
 * Mirrors the current rdc.in careers page (AUDIT_REPORT.md, Section 3).
 * Live openings and vacancy counts change over time — the business should keep
 * this list current, or it should later be driven from an ATS / Google Form.
 */

export type Job = {
  title: string;
  location: string;
  vacancies: string;
  experience: string;
  qualification: string;
};

export const applyEmail = "careers@rdc.in";

export const jobs: Job[] = [
  {
    title: "Trainee Engineers",
    location: "Pan India",
    vacancies: "20",
    experience: "Fresher (no experience required)",
    qualification: "B.E. / B.Tech in Civil, Mechanical or Electrical",
  },
  {
    title: "Safety Officers",
    location: "North, South, East & West",
    vacancies: "4",
    experience: "4–6 years",
    qualification:
      "B.E. / B.Tech (Mechanical/Electrical) + Diploma in Industrial Safety",
  },
  {
    title: "QA / QC Staff",
    location: "Pan India",
    vacancies: "10",
    experience: "2–10 years",
    qualification: "Civil engineering graduate",
  },
  {
    title: "Chartered Accountant",
    location: "Thane / Mumbai",
    vacancies: "1",
    experience: "1–3 years",
    qualification: "Qualified Chartered Accountant",
  },
  {
    title: "Sales Officers",
    location: "Pan India",
    vacancies: "10",
    experience: "0–10 years",
    qualification: "Engineering graduate, MBA or post-graduate",
  },
];

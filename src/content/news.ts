/**
 * Company news & events.
 *
 * Sourced from the current rdc.in events page (AUDIT_REPORT.md, Section 3).
 * The business should keep this current; individual detail pages
 * (legacy event-detail.php?id=N) migrate to /media/[slug] in a later phase.
 */

export type NewsItem = {
  date: string;
  title: string;
  summary: string;
};

export const news: NewsItem[] = [
  {
    date: "2024-10-04",
    title: "National Cube Test Competition — Award Ceremony",
    summary:
      "In collaboration with the Indian Concrete Institute, RDC hosted the award ceremony for its National Cube Test Competition at Anna University, Chennai.",
  },
  {
    date: "2024-09-18",
    title: "ET Now Infra Focus Award",
    summary:
      "RDC Concrete was recognised among the best construction and infrastructure brands at the ET Now Infra Focus Awards.",
  },
  {
    date: "2024-03-01",
    title: "BITS Pilani partnership",
    summary:
      "RDC partnered with BITS Pilani on a staff skill-enhancement programme, strengthening its unique training system.",
  },
  {
    date: "2024-01-01",
    title: "100th manufacturing plant opens in Surat",
    summary:
      "RDC marked a major milestone with the opening of its 100th ready-mixed concrete plant, in Surat.",
  },
  {
    date: "2023-12-01",
    title: "Investor stake acquisition",
    summary:
      "A group of investors led by Ashish Kacholia acquired a stake in RDC Concrete, backing the company's growth.",
  },
  {
    date: "2023-11-01",
    title: "Brand refresh",
    summary:
      "RDC unveiled a refreshed brand identity, reflecting its position as a modern, digitally-driven RMC leader.",
  },
  {
    date: "2023-09-01",
    title: "'Meri Pehli Udaan' employee initiative",
    summary:
      "RDC gave 41 employees their first-ever flight experience through the 'Meri Pehli Udaan' initiative.",
  },
];

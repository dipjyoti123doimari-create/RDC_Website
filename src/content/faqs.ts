/**
 * Frequently asked questions.
 *
 * Questions mirror the current rdc.in FAQ page (AUDIT_REPORT.md, Section 3).
 * Answers here are concise, accurate summaries; the business should review and
 * expand them with authoritative technical detail before launch.
 */

export type Faq = {
  question: string;
  answer: string;
};

export const faqs: Faq[] = [
  {
    question: "How is ready-mixed concrete quality assured?",
    answer:
      "Every mix is designed in RDC's well-equipped laboratories to comply with Indian Standards, produced in fully computerised batching plants, and monitored through QA/QC processes. Most RDC plants are Quality Council of India (QCI) certified.",
  },
  {
    question: "Can water be added to ready-mixed concrete on-site?",
    answer:
      "No. Adding water on-site alters the water-cement ratio and can seriously reduce strength and durability. If additional workability is required, contact RDC so it can be addressed correctly at the plant or with approved admixtures.",
  },
  {
    question: "How can I verify the quantity of concrete delivered?",
    answer:
      "Deliveries are backed by weighbridge records and dispatch documentation. RDC's online weighbridges generate weighment slips, and RDCTRAK provides real-time tracking of transit mixers.",
  },
  {
    question: "What is RDC's minimum delivery load?",
    answer:
      "Minimum load requirements vary by location and product. Please contact your nearest RDC plant or sales team for the applicable minimum for your site.",
  },
  {
    question: "What is the unloading time limit for a transit mixer?",
    answer:
      "Concrete should be discharged within the permissible time from batching, which depends on the mix, ambient temperature and use of retarding admixtures. RDC's team advises the correct window for each delivery.",
  },
  {
    question: "How long does concrete remain usable in different seasons?",
    answer:
      "Usable (workable) time depends on temperature and mix design — it is shorter in hot weather and longer in cool conditions. Workability-retaining products such as RDC ProCrete extend the usable window for long hauls.",
  },
  {
    question: "Which concrete type is designed for pothole repair?",
    answer:
      "Rapid-setting, high early-strength solutions such as RDC ExpressCrete are suited to fast road and pavement repairs, returning surfaces to service quickly.",
  },
  {
    question: "What concrete type reduces carbon emissions?",
    answer:
      "RDC GreenCrete is formulated to lower embodied carbon by optimising binder content and incorporating supplementary cementitious materials.",
  },
  {
    question: "What special concrete aids water conservation in walkway paving?",
    answer:
      "RDC NatureCrete is a pervious concrete that allows water to percolate through paved surfaces, supporting groundwater recharge and stormwater management.",
  },
  {
    question: "What concrete suits intricate or heavily reinforced structural designs?",
    answer:
      "RDC SelfCrete (self-compacting concrete) flows into congested reinforcement and complex formwork under its own weight, without mechanical vibration.",
  },
  {
    question: "Can the core temperature of mass concrete be predicted?",
    answer:
      "Yes. For mass pours, RDC's technical team models the heat of hydration and uses temperature-controlled mixes such as RDC TempCrete to manage thermal gradients and reduce cracking risk.",
  },
  {
    question: "How do transit mixers and concrete pumps operate?",
    answer:
      "Transit mixers keep concrete agitated in transit to preserve its properties, while concrete pumps convey it efficiently to the point of placement — especially valuable for high-rise and hard-to-reach pours. RDC conducts pre-delivery site surveys to plan safe access.",
  },
];

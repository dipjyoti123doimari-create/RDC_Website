/**
 * RDC plant & office locations.
 *
 * Region list sourced from the current rdc.in "Plant Locations" page
 * (AUDIT_REPORT.md, Section 3). Exact per-plant addresses, GST numbers and
 * local phone numbers are business-owned data to be supplied and verified
 * before launch — this file captures the network structure by region.
 */

export type Region = {
  name: string;
  zone: "North" | "South" | "East" | "West" | "Central";
  /** Known specific plant clusters where documented on the current site. */
  plants?: string[];
};

export const regions: Region[] = [
  {
    name: "Bangalore",
    zone: "South",
    plants: [
      "Mysore Road",
      "Veerasandra",
      "Yelahanka",
      "Budigere",
      "Whitefield",
      "Kannur (Hegde Nagar)",
      "Anjanapura",
      "Tumkur Road",
      "Devanahalli",
    ],
  },
  { name: "Chennai", zone: "South" },
  { name: "Coimbatore", zone: "South" },
  { name: "Hyderabad", zone: "South" },
  { name: "Mangalore", zone: "South" },
  { name: "Kerala", zone: "South" },
  { name: "Goa", zone: "West" },
  { name: "Mumbai", zone: "West" },
  { name: "Pune", zone: "West" },
  { name: "Nagpur", zone: "West" },
  { name: "Indore", zone: "Central" },
  { name: "Chhattisgarh", zone: "Central" },
  { name: "Delhi NCR", zone: "North" },
  { name: "Dehradun", zone: "North" },
  { name: "Haridwar", zone: "North" },
  { name: "Lucknow", zone: "North" },
  { name: "Ayodhya", zone: "North" },
  { name: "Punjab", zone: "North" },
  { name: "Kolkata", zone: "East" },
  { name: "Bhubaneswar", zone: "East" },
  { name: "Cuttack", zone: "East" },
  { name: "Jharkhand", zone: "East" },
  { name: "Assam", zone: "East" },
  { name: "Guwahati", zone: "East" },
];

export const zones = ["North", "South", "East", "West", "Central"] as const;

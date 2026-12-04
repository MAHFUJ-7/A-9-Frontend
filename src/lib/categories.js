export const CATEGORIES = [
  {
    name: "Construction Equipment",
    short: "Construction",
    blurb: "Excavators, mixers, compactors and site-ready machinery.",
    icon: "hardhat",
    accent: "from-orange-500/20 to-amber-500/5",
  },
  {
    name: "Photography Equipment",
    short: "Photography",
    blurb: "Cinema bodies, fast glass, lighting and audio kits.",
    icon: "camera",
    accent: "from-orange-500/20 to-amber-500/5",
  },
  {
    name: "Vehicles & Transportation",
    short: "Vehicles",
    blurb: "Vans, trucks and movers for the jobs that need wheels.",
    icon: "truck",
    accent: "from-orange-500/20 to-amber-500/5",
  },
  {
    name: "Agriculture Equipment",
    short: "Agriculture",
    blurb: "Irrigation, harvesters and field tools for every season.",
    icon: "sprout",
    accent: "from-orange-500/20 to-amber-500/5",
  },
  {
    name: "Event Equipment",
    short: "Event gear",
    blurb: "Stages, sound systems, lighting and seating made easy.",
    icon: "party",
    accent: "from-orange-500/20 to-amber-500/5",
  },
  {
    name: "Electronics",
    short: "Electronics",
    blurb: "Projectors, laptops, screens and production hardware.",
    icon: "monitor",
    accent: "from-orange-500/20 to-amber-500/5",
  },
];

export const RENTAL_TYPES = [
  { value: "daily", label: "Daily" },
  { value: "weekly", label: "Weekly" },
  { value: "monthly", label: "Monthly" },
];

export const CONDITIONS = ["New", "Like new", "Excellent", "Good", "Fair"];

export function categoryShortName(name) {
  return CATEGORIES.find((category) => category.name === name)?.short || name;
}

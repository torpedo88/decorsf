// Placeholder content for Decor SF POC. Swap with real assets later.

export type Service = {
  title: string;
  blurb: string;
  tags: string[];
};

export type Project = {
  title: string;
  category: string;
  location: string;
  year: string;
  hue: [string, string]; // gradient stops for placeholder visual
  blurb: string;
};

export type Review = {
  name: string;
  event: string;
  rating: number;
  quote: string;
};

export const services: Service[] = [
  {
    title: "Weddings",
    blurb:
      "From intimate ceremonies to grand receptions — bespoke mandaps, floral arches, drapery and ambient lighting.",
    tags: ["Mandap", "Florals", "Lighting", "Stage"],
  },
  {
    title: "Corporate & Galas",
    blurb:
      "Brand-forward stage design, product reveals and elegant gala settings that command the room.",
    tags: ["Stage", "Branding", "AV", "Lounge"],
  },
  {
    title: "Private Celebrations",
    blurb:
      "Birthdays, anniversaries and milestones styled with a personal signature and warm detail.",
    tags: ["Themes", "Balloons", "Tablescapes"],
  },
  {
    title: "Cultural & Festive",
    blurb:
      "Sangeet, Diwali, Eid and seasonal celebrations with rich color, texture and tradition.",
    tags: ["Mehndi", "Backdrops", "Rangoli"],
  },
  {
    title: "Floral Design",
    blurb:
      "Statement installations, hanging gardens and fresh arrangements crafted in-house.",
    tags: ["Installations", "Bouquets", "Centerpieces"],
  },
  {
    title: "Lighting & Ambience",
    blurb:
      "Architectural uplighting, chandeliers, candlescapes and mood programming.",
    tags: ["Uplight", "Chandelier", "Candles"],
  },
];

export const projects: Project[] = [
  {
    title: "Golden Mandap",
    category: "Wedding",
    location: "Napa Valley",
    year: "2025",
    hue: ["#3a2a12", "#d9b44a"],
    blurb: "A 24ft floral mandap under 2,000 hanging candles.",
  },
  {
    title: "Midnight Gala",
    category: "Corporate",
    location: "San Francisco",
    year: "2025",
    hue: ["#0e1430", "#7c6cf0"],
    blurb: "Black-tie product reveal with mirrored stage.",
  },
  {
    title: "Rose Pavilion",
    category: "Reception",
    location: "Sonoma",
    year: "2024",
    hue: ["#3a1220", "#e7889b"],
    blurb: "Ten thousand roses across a glass pavilion.",
  },
  {
    title: "Festival of Light",
    category: "Cultural",
    location: "Fremont",
    year: "2024",
    hue: ["#2a1406", "#f3a73c"],
    blurb: "Diwali courtyard with floating diyas.",
  },
  {
    title: "Emerald Soirée",
    category: "Private",
    location: "Palo Alto",
    year: "2024",
    hue: ["#06251c", "#3fb98a"],
    blurb: "Garden anniversary in deep emerald and gold.",
  },
  {
    title: "Crystal Ballroom",
    category: "Wedding",
    location: "San Jose",
    year: "2023",
    hue: ["#1a1626", "#cbb6f0"],
    blurb: "Cascading crystal chandeliers and white orchids.",
  },
];

export const reviews: Review[] = [
  {
    name: "Aisha & Rohan",
    event: "Wedding · Napa Valley",
    rating: 5,
    quote:
      "Decor SF turned our vision into something beyond imagination. Every guest is still talking about the candlelit mandap.",
  },
  {
    name: "Marcus Lee",
    event: "Corporate Gala · SF",
    rating: 5,
    quote:
      "Flawless execution and a stage that made our launch unforgettable. True professionals from concept to teardown.",
  },
  {
    name: "Priya Nair",
    event: "50th Anniversary",
    rating: 5,
    quote:
      "Warm, detailed, and stunning. They listened to every story and wove it into the room.",
  },
  {
    name: "The Okafor Family",
    event: "Diwali Celebration",
    rating: 5,
    quote:
      "The courtyard of floating lights brought our whole family to tears. Magical.",
  },
];

export const stats = [
  { value: "12+", label: "Years Crafting" },
  { value: "640", label: "Events Styled" },
  { value: "30k", label: "Stems Sourced / yr" },
  { value: "5.0", label: "Avg. Rating" },
];

export const nav = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "About", href: "#about" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

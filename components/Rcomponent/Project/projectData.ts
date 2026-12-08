export interface BentoProjectItem {
  id: string;
  title: string;
  category: string;
  number: string;
  description: string;
  tech: string[];
  image: string;
  liveDemo: string;
  github: string;
}

const projectData: BentoProjectItem[] = [
  {
    id: "aurora",
    title: "Aurora Finance",
    category: "Finance",
    number: "02",
    description:
      "A modern fintech dashboard for tracking investments, portfolios and real-time market analytics with elegant data visualizations.",
    tech: ["React", "Recharts", "Tailwind", "Node.js"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    liveDemo: "#",
    github: "#",
  },
  {
    id: "northwind",
    title: "Northwind Travel",
    category: "Travel",
    number: "04",
    description:
      "An immersive travel booking platform with curated destination guides, interactive maps, and seamless itinerary planning.",
    tech: ["Next.js", "Mapbox", "Prisma"],
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80",
    liveDemo: "#",
    github: "#",
  },
  {
    id: "cove",
    title: "Cove Commerce",
    category: "E-Commerce",
    number: "03",
    description:
      "A sleek, minimalist e-commerce experience focused on artisan goods, with a frictionless checkout and storytelling product pages.",
    tech: ["React", "Stripe", "Sanity"],
    image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=1200&q=80",
    liveDemo: "#",
    github: "#",
  },
  {
    id: "lume",
    title: "Lume Store",
    category: "Fashion",
    number: "06",
    description:
      "A luxury fashion boutique website with refined editorial layouts, subtle motion design, and a thoughtful shopping flow.",
    tech: ["Astro", "GSAP", "Shopify"],
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80",
    liveDemo: "#",
    github: "#",
  },
  {
    id: "atlas",
    title: "Atlas Analytics",
    category: "SaaS",
    number: "05",
    description:
      "A B2B SaaS analytics platform delivering real-time product metrics, team collaboration tools, and customizable dashboards.",
    tech: ["React", "D3.js", "PostgreSQL"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    liveDemo: "#",
    github: "#",
  },
  {
    id: "monocle",
    title: "Monocle Journal",
    category: "Editorial",
    number: "07",
    description:
      "A typography-first editorial publication for long-form essays, with a reading experience that feels like a fine magazine.",
    tech: ["Remix", "MDX", "Tailwind"],
    image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=80",
    liveDemo: "#",
    github: "#",
  },
];

export default projectData;

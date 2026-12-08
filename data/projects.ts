export type ProjectCategoryGroup =
  | "Professional Projects"
  | "Creative Experiments & Concepts"
  | "Personal & Academic Projects";

export interface Project {
  id: string;
  number: string;
  slug: string;
  title: string;
  categoryGroup: ProjectCategoryGroup;
  categoryLabel: string;
  status: string;
  description: string;
  contributions: string[];
  technologies: string[];
  website?: string;
  featured?: boolean;
  featuredImage?: string;
  mockupVideo?: string;
  gallery?: string[];
  featuredHighlight?: {
    value: string;
    label: string;
  };
}

export const PROJECT_CATEGORIES: ("All" | ProjectCategoryGroup)[] = [
  "All",
  "Professional Projects",
  "Creative Experiments & Concepts",
  "Personal & Academic Projects",
];

export const DEFAULT_PROJECTS: Project[] = [
  {
    id: "summora-adventure",
    number: "01",
    slug: "summora-adventure",
    title: "Summora Adventure",
    categoryGroup: "Professional Projects",
    categoryLabel: "Professional Project | Travel & Adventure Platform",
    status: "Officially Released",
    website: "https://summoraadventure.com/",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "GSAP",
      "Lenis",
      "REST APIs",
      "CSS",
    ],
    description:
      "A Nepal-based adventure travel platform built to showcase Himalayan trekking, two-wheel adventures and cultural and scenic journeys. The platform provides an immersive travel experience with adventure packages, detailed itineraries, package comparisons and booking-related journeys.",
    contributions: [
      "Developed the main website and reusable frontend components.",
      "Built adventure package listings and itinerary pages.",
      "Implemented three-column itinerary layouts and package comparison tables.",
      "Developed booking and Plan Your Trip workflows.",
      "Designed and developed an administrative dashboard.",
      "Integrated APIs for packages, bookings, blogs and dashboard content.",
      "Implemented GSAP animations and Lenis smooth scrolling.",
      "Worked on responsive layouts and interactive sections.",
    ],
    featured: true,
    featuredImage: "/images/summora.png",
    gallery: ["/images/summora.png"],
    featuredHighlight: {
      value: "Live",
      label: "officially released platform",
    },
  },
  {
    id: "autoparts-international",
    number: "02",
    slug: "autoparts-international",
    title: "Autoparts International",
    categoryGroup: "Professional Projects",
    categoryLabel: "Professional Project | Automotive E-commerce",
    status: "Officially Released",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "GSAP",
      "Three.js / React Three Fiber",
      "TanStack Query",
      "Embla Carousel",
      "REST APIs",
      "CSS",
    ],
    description:
      "An automotive spare-parts platform focused on product discovery, vehicle-related visual presentation, product catalogues and responsive shopping experiences.",
    contributions: [
      "Developed homepage sections and reusable components.",
      "Implemented a car animation using an approximately 217-frame image sequence after the initial 3D approach was rejected.",
      "Built product cards and product listing interfaces.",
      "Implemented sidebar-based product filtering and search.",
      "Developed pagination with nine products per page.",
      "Built a mobile filter drawer.",
      "Worked on API integration and TanStack Query.",
      "Contributed to Git/GitHub and CI/CD workflows.",
    ],
    gallery: ["/images/api-1.png"],
  },
  {
    id: "roselin",
    number: "03",
    slug: "roselin",
    title: "Roselin",
    categoryGroup: "Professional Projects",
    categoryLabel: "Professional Project | Beauty & Cosmetics",
    status: "Completed",
    website: "https://roselin-six.vercel.app/",
    technologies: ["Next.js", "React", "TypeScript", "CSS"],
    description:
      "A beauty and cosmetics brand website focused on editorial-style presentation, product collections and a refined digital brand experience.",
    contributions: [
      "Developed an eight-page responsive website.",
      "Created Home, About, Products, Exclusive, Gallery, Reviews, Blog and Contact pages.",
      "Built reusable product cards and collection layouts.",
      "Worked on product presentation and consistent styling.",
      "Refined typography, spacing and responsive layouts.",
      "Deployed the completed project to Vercel.",
    ],
    featured: true,
    featuredImage: "/images/roselin.png",
    gallery: ["/images/roselin.png", "/images/roselin (2).png"],
    featuredHighlight: {
      value: "8",
      label: "pages built and deployed",
    },
  },
  {
    id: "red-bull-nepal",
    number: "04",
    slug: "red-bull-nepal",
    title: "Red Bull Nepal",
    categoryGroup: "Creative Experiments & Concepts",
    categoryLabel: "Creative Concept | Interactive Brand Experience",
    status: "Client-Rejected Concept",
    technologies: [
      "React",
      "JavaScript",
      "CSS",
      "GSAP",
      "Three.js / React Three Fiber",
      "WebGL",
    ],
    description:
      "A creative website redesign and client presentation concept exploring an immersive digital experience for Red Bull Nepal, incorporating brand-oriented visual storytelling and NPL-related content.",
    contributions: [
      "Explored a redesigned digital brand experience.",
      "Developed a 3D Red Bull can concept.",
      "Worked on interactive visual sections and animated transitions.",
      "Explored 3D product presentation and integration into the homepage.",
      "Prepared the project as a client pitch and demonstration.",
    ],
    featured: true,
    featuredImage: "/images/redbull-1.png",
    gallery: [
      "/images/redbull-1.png",
      "/images/redbull-2.png",
      "/images/redbull-3.png",
    ],
    featuredHighlight: {
      value: "3D",
      label: "interactive brand pitch concept",
    },
  },
  {
    id: "bhagya-nepal",
    number: "05",
    slug: "bhagya-nepal",
    title: "Bhagya Nepal",
    categoryGroup: "Creative Experiments & Concepts",
    categoryLabel: "Creative Concept | Animated Brand Website",
    status: "Client-Rejected Concept",
    technologies: ["React", "JavaScript", "CSS", "GSAP"],
    description:
      "A nature-inspired brand website concept focused on organic visual storytelling, animated hero sections and distinctive interactive transitions.",
    contributions: [
      "Developed an animated hero section with dissolving visual transitions.",
      "Implemented custom preloader animations.",
      "Explored leaf and feather-inspired motion effects.",
      "Worked on layered visual compositions.",
      "Refined animation timing and transitions.",
    ],
    featured: true,
    featuredImage: "/images/bhagya-nepal.png",
    gallery: [
      "/images/bhagya-nepal.png",
      "/images/bhagya-nepal-1.png",
      "/images/bhagya-nepal-2.png",
    ],
    featuredHighlight: {
      value: "GSAP",
      label: "dissolving hero & preloader concept",
    },
  },
  {
    id: "kusum-capital-solutions",
    number: "06",
    slug: "kusum-capital-solutions",
    title: "Kusum Capital Solutions",
    categoryGroup: "Creative Experiments & Concepts",
    categoryLabel: "Creative Concept | Corporate Website Redesign",
    status: "Client-Rejected Concept",
    technologies: ["React", "JavaScript", "CSS"],
    description:
      "A corporate website redesign concept for a financial services brand, focused on improving page structure, content presentation and the overall professional interface.",
    contributions: [
      "Redesigned the homepage and About Us page.",
      "Worked on corporate layouts and visual hierarchy.",
      "Developed a side-modal appointment interface.",
      "Refined content sections and navigation.",
      "Created a functional frontend demonstration.",
    ],
    gallery: [
      "/images/kusumcvapital1.png",
      "/images/kusumcapital2.png",
      "/images/kusumcapital3.png",
    ],
  },
  {
    id: "arola-website-clone",
    number: "07",
    slug: "arola-website-clone",
    title: "Arola Website Clone",
    categoryGroup: "Creative Experiments & Concepts",
    categoryLabel: "Creative Experiment | Interactive Website Recreation",
    status: "Personal Deployment",
    website:
      "https://arola-clone-iewg-bxhootael-sujal-shresthas-projects-e635f435.vercel.app/",
    technologies: ["React", "JavaScript", "GSAP", "CSS", "WebGL", "GLSL"],
    description:
      "A frontend recreation project focused on advanced website interactions, scroll-based animations, layered visuals and creative visual effects.",
    contributions: [
      "Recreated website sections and layouts.",
      "Explored CSS blending modes and layered visual compositions.",
      "Implemented GSAP timelines and ScrollTrigger animations.",
      "Experimented with scroll pinning and image sequences.",
      "Explored WebGL and GLSL shader-based ripple effects.",
    ],
    featured: true,
    featuredImage: "/images/arola.png",
    gallery: ["/images/arola.png"],
    featuredHighlight: {
      value: "WebGL",
      label: "GLSL ripple & scroll triggers",
    },
  },
  {
    id: "eternal-website-clone",
    number: "08",
    slug: "eternal-website-clone",
    title: "Eternal Website Clone",
    categoryGroup: "Creative Experiments & Concepts",
    categoryLabel: "Creative Experiment | Advanced Frontend Recreation",
    status: "Personal Experiment",
    technologies: [
      "React",
      "JavaScript",
      "Three.js",
      "React Three Fiber",
      "WebGL",
      "GLSL",
      "GSAP",
      "CSS",
    ],
    description:
      "An immersive frontend recreation project exploring scroll-driven storytelling, image sequencing and advanced browser graphics.",
    contributions: [
      "Recreated the homepage structure and visual layouts.",
      "Implemented scroll-driven image sequencing.",
      "Explored CSS clip-path transitions.",
      "Experimented with Three.js and React Three Fiber.",
      "Explored WebGL rendering and GLSL shaders.",
      "Worked on complex visual layouts and transitions.",
    ],
  },
  {
    id: "movie-suggestion",
    number: "09",
    slug: "movie-suggestion",
    title: "Movie Suggestion",
    categoryGroup: "Personal & Academic Projects",
    categoryLabel: "Personal Project | Movie Discovery Application",
    status: "Personal Project",
    website: "https://react-moviesuggestion-tmdb-i2yo-6ckpvirqs.vercel.app/",
    technologies: ["React", "JavaScript", "TMDB API", "CSS"],
    description:
      "A React-based movie discovery project built around The Movie Database API, exploring external data integration and dynamic movie information rendering.",
    contributions: [
      "Developed a React component-based application.",
      "Integrated the TMDB API.",
      "Retrieved and displayed external movie information.",
      "Worked on dynamic data rendering and interface structure.",
    ],
  },
  {
    id: "intelliminute",
    number: "10",
    slug: "intelliminute",
    title: "Intelliminute",
    categoryGroup: "Personal & Academic Projects",
    categoryLabel: "Academic Project",
    status: "Academic Project",
    technologies: ["To be confirmed"],
    description:
      "An academic software project. Its detailed functionality, modules and technical implementation will be added later.",
    contributions: [],
  },
];

export const FEATURED_PROJECTS = DEFAULT_PROJECTS.filter(
  (project) => project.featured && (project.mockupVideo || project.featuredImage),
).slice(0, 5);

export function getProjectBySlug(slug: string): Project | undefined {
  return DEFAULT_PROJECTS.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  previousProject: Project | null;
  nextProject: Project | null;
} {
  const currentIndex = DEFAULT_PROJECTS.findIndex(
    (project) => project.slug === slug,
  );

  if (currentIndex === -1) {
    return {
      previousProject: null,
      nextProject: null,
    };
  }

  const previousProject =
    DEFAULT_PROJECTS[
      (currentIndex - 1 + DEFAULT_PROJECTS.length) % DEFAULT_PROJECTS.length
    ];

  const nextProject =
    DEFAULT_PROJECTS[(currentIndex + 1) % DEFAULT_PROJECTS.length];

  return {
    previousProject,
    nextProject,
  };
}

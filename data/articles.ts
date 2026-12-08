export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  publishedAt: string;
  readTime: string;
  coverImage: string;
  tags: string[];
  excerpt: string;
  sections: ArticleSection[];
  keyTakeaways: string[];
}

export const DEFAULT_ARTICLES: Article[] = [
  {
    id: "calm-motion-systems",
    slug: "designing-calm-motion-in-react",
    title: "Designing Calm Motion in React Interfaces",
    subtitle:
      "How restrained easing, short durations, and intentional choreography make interfaces feel responsive instead of noisy.",
    category: "Motion",
    publishedAt: "Oct 14, 2026",
    readTime: "5 min read",
    coverImage:
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1400&q=80",
    tags: ["Framer Motion", "UI Animation", "React", "Accessibility"],
    excerpt:
      "Motion works best when users barely notice the animation itself—only that every state change feels connected, clear, and effortless.",
    sections: [
      {
        heading: "Why Restraint Matters",
        paragraphs: [
          "Early in frontend projects, it is tempting to animate every card, badge, and headline with long springs or dramatic offsets. While that can look impressive in isolation, heavy motion quickly slows down daily navigation.",
          "Calm motion focuses on orientation and feedback. A subtle 16-to-28px entrance or a 220ms hover lift gives the eye a clear anchor without delaying the moment a user can read or click.",
        ],
      },
      {
        heading: "Practical Timing & Curves",
        paragraphs: [
          "Choosing one consistent cubic-bezier curve across a site—such as [0.22, 1, 0.36, 1]—creates a shared physical rhythm. Elements accelerate cleanly and settle softly rather than snapping or bouncing.",
        ],
        bullets: [
          "Keep micro-interactions between 150ms and 260ms.",
          "Animate GPU-friendly properties: transform and opacity.",
          "Respect prefers-reduced-motion so transitions gracefully collapse.",
        ],
      },
      {
        heading: "Shared Layout Transitions",
        paragraphs: [
          "Features like Framer Motion's layoutId make navigation bars and filter tabs feel tactile. Moving a single pill indicator across active links communicates location instantaneously with zero visual clutter.",
        ],
      },
    ],
    keyTakeaways: [
      "Treat animation as visual feedback, not decoration.",
      "Standardize easing curves across components.",
      "Always pair motion with reduced-motion fallbacks.",
    ],
  },
  {
    id: "bento-hierarchy",
    slug: "structuring-bento-grids-for-clarity",
    title: "Structuring Bento Grids for Visual Clarity",
    subtitle:
      "Balancing asymmetric card spans, image contrast, and breathing room in modern project showcases.",
    category: "UI Systems",
    publishedAt: "Sep 28, 2026",
    readTime: "4 min read",
    coverImage:
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1400&q=80",
    tags: ["Layout", "Tailwind CSS", "Bento Grid", "Visual Hierarchy"],
    excerpt:
      "Asymmetric grids turn a flat list of cards into an editorial story—as long as typography and contrast stay disciplined.",
    sections: [
      {
        heading: "Lead With One Focal Tile",
        paragraphs: [
          "A Bento grid works because not every item carries equal visual weight. Giving one featured project a 2x2 span immediately establishes an entry point for scanning.",
          "Secondary tiles can sit beside it as wide horizontal cards or compact square cards, creating natural rhythm without forcing users to read everything at once.",
        ],
      },
      {
        heading: "Protecting Text Over Photography",
        paragraphs: [
          "Full-bleed photography looks rich, but raw images rarely guarantee readable text. A soft directional gradient mask matching the page surface (#f3f3f1) keeps headlines crisp while letting the top half of the photograph breathe.",
        ],
        bullets: [
          "Use consistent corner radii (28px–32px) across nested panels.",
          "Limit each card to category, title, one-line summary, and 3–4 tags.",
          "Collapse complex multi-column spans into clean single-column cards on mobile.",
        ],
      },
    ],
    keyTakeaways: [
      "Hierarchy requires contrast between large and compact tiles.",
      "Surface-matched gradient overlays preserve legibility over images.",
      "Design mobile stacks separately instead of shrinking desktop spans.",
    ],
  },
  {
    id: "page-based-next-architecture",
    slug: "moving-from-single-scroll-to-multi-page-nextjs",
    title: "Moving From Single-Scroll Sites to Multi-Page Next.js Apps",
    subtitle:
      "Why splitting a portfolio into dedicated App Router routes improves focus, deep linking, and maintainability.",
    category: "Architecture",
    publishedAt: "Aug 19, 2026",
    readTime: "6 min read",
    coverImage:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1400&q=80",
    tags: ["Next.js", "App Router", "Routing", "TypeScript"],
    excerpt:
      "Single-page portfolios start simple, but dedicated routes give every project, article, and story room to breathe.",
    sections: [
      {
        heading: "The Limits of Long Single-Page Scrolls",
        paragraphs: [
          "When Home, About, Stack, Projects, Articles, and Contact all live inside one vertical page, every section has to compete for screen time and bundle weight.",
          "Splitting those areas into dedicated routes—/, /about, /projects, /articles, and /contact—gives each topic clear metadata, cleaner URLs, and a calmer reading pace.",
        ],
      },
      {
        heading: "Keeping Shared Chrome Light",
        paragraphs: [
          "With Next.js App Router, a shared ClientLayout holds the persistent Navbar and Footer while each route renders only the content relevant to that page. Prefetching via next/link keeps transitions near-instant.",
        ],
        bullets: [
          "Keep data files typed and decoupled from UI components.",
          "Use generateStaticParams for project and article detail routes.",
          "Provide clear back-navigation and next/previous links on detail pages.",
        ],
      },
    ],
    keyTakeaways: [
      "Dedicated pages let each section have real depth without overwhelming visitors.",
      "Server-rendered pages + client motion islands keep bundles lean.",
      "Data-driven dynamic routes scale cleanly as new work is added.",
    ],
  },
  {
    id: "accessible-glass-surfaces",
    slug: "crafting-accessible-light-glass-surfaces",
    title: "Crafting Accessible Light Glass Surfaces",
    subtitle:
      "Getting translucent cards, subtle borders, and focus rings right on warm off-white backgrounds.",
    category: "Frontend",
    publishedAt: "Jul 08, 2026",
    readTime: "4 min read",
    coverImage:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1400&q=80",
    tags: ["CSS", "Accessibility", "Design Tokens", "UI Craft"],
    excerpt:
      "Light glassmorphism looks effortless on warm neutral canvases when border opacity, text contrast, and keyboard focus are calibrated carefully.",
    sections: [
      {
        heading: "Warm Canvas Over Pure White",
        paragraphs: [
          "Using an off-white stone surface like #f3f3f1 gives translucent white cards (bg-white/50 with backdrop-blur) subtle elevation without harsh drop shadows.",
          "Hairline borders at 5% to 10% black opacity define card boundaries cleanly, while hovering transitions cards toward solid white for clear interactive feedback.",
        ],
      },
      {
        heading: "Never Hide Focus States",
        paragraphs: [
          "Rounded pill buttons and cards still need unmistakable keyboard focus indicators. Pairing focus-visible rings with matching page-colored offsets ensures keyboard users can navigate every link effortlessly.",
        ],
        bullets: [
          "Test muted copy (#5f6870 and #666) against translucent card backgrounds.",
          "Use focus-visible instead of removing outlines globally.",
          "Keep interactive hit areas at least 44px tall on touch screens.",
        ],
      },
    ],
    keyTakeaways: [
      "Off-white backgrounds make translucent white surfaces naturally pop.",
      "Subtle 5%–10% borders replace heavy box shadows.",
      "Accessible focus rings belong in the design system from day one.",
    ],
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return DEFAULT_ARTICLES.find((article) => article.slug === slug);
}

export function getAdjacentArticles(slug: string): {
  previousArticle: Article | null;
  nextArticle: Article | null;
} {
  const currentIndex = DEFAULT_ARTICLES.findIndex(
    (article) => article.slug === slug,
  );

  if (currentIndex === -1) {
    return {
      previousArticle: null,
      nextArticle: null,
    };
  }

  const previousArticle =
    DEFAULT_ARTICLES[
      (currentIndex - 1 + DEFAULT_ARTICLES.length) % DEFAULT_ARTICLES.length
    ];

  const nextArticle =
    DEFAULT_ARTICLES[(currentIndex + 1) % DEFAULT_ARTICLES.length];

  return {
    previousArticle,
    nextArticle,
  };
}

// Premium easing
export const easeSmooth: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const easeGentle: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94];

// Stagger container for bento grid reveal
export const stagger = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

// Individual grid card reveal
export const gridReveal = {
  hidden: {
    opacity: 0,
    y: 30,
    scale: 0.95,
    filter: "blur(8px)",
  },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.8,
      ease: easeSmooth,
    },
  },
};

// Hover reveal for card details
export const hoverReveal = {
  rest: {
    opacity: 0,
    y: 12,
    transition: { duration: 0.35, ease: easeSmooth },
  },
  hover: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: easeSmooth, delay: 0.1 },
  },
};

export const scatterLayout = [
  { x: -380, y: -220, rotate: -12, scale: 1 },
  { x: -520, y: -30, rotate: -18, scale: 1 },
  { x: 360, y: -260, rotate: 14, scale: 1 },
  { x: -320, y: 240, rotate: -8, scale: 1 },
  { x: 480, y: -20, rotate: 10, scale: 1 },
  { x: 200, y: 280, rotate: 16, scale: 1 },
];

const GRID_MAX_W = 1024;
const CARD_GAP = 12;
const COL_W = (GRID_MAX_W - 3 * CARD_GAP) / 4;
const ROW_H = 170;
const FEATURED_W = COL_W * 2 + CARD_GAP;

export const bentoLayout = [
  // Aurora (featured, 2x2 at top-left)
  {
    x: -FEATURED_W / 2 - COL_W / 2 - CARD_GAP / 2,
    y: -160,
    rotate: 0,
    scale: 1,
  },
  // Northwind (col 2 row 0)
  { x: COL_W / 2 + CARD_GAP / 2, y: -238, rotate: 0, scale: 0.85 },
  // Cove (col 3 row 0)
  {
    x: FEATURED_W / 2 + COL_W / 2 + CARD_GAP * 1.5,
    y: -238,
    rotate: 0,
    scale: 0.85,
  },
  // Lume (col 2 row 1)
  { x: COL_W / 2 + CARD_GAP / 2, y: -68, rotate: 0, scale: 0.85 },
  // Atlas (col 3 row 1)
  {
    x: FEATURED_W / 2 + COL_W / 2 + CARD_GAP * 1.5,
    y: -68,
    rotate: 0,
    scale: 0.85,
  },
  // Monocle (col 0 row 2)
  {
    x: -FEATURED_W / 2 - COL_W / 2 - CARD_GAP / 2,
    y: 102,
    rotate: 0,
    scale: 0.85,
  },
];

export const scrollPulse = {
  initial: { opacity: 0.4, y: 0 },
  animate: {
    opacity: [0.4, 1, 0.4],
    y: [0, 6, 0],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

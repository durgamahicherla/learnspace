import { Variants } from "framer-motion";

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.1,
    },
  },
};

export const tileVariant: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 24,
    },
  },
};

export const cardHover = {
  rest: { scale: 1 },
  hover: {
    scale: 1.015,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 20,
    },
  },
};

export const progressBarVariant: Variants = {
  hidden: { scaleX: 0, originX: 0 },
  visible: (progress: number) => ({
    scaleX: progress / 100,
    originX: 0,
    transition: {
      delay: 0.6,
      duration: 1.2,
      ease: [0.4, 0, 0.2, 1],
    },
  }),
};

export const navHighlight: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
};

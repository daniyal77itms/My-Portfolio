export const EASING = [0.22, 1, 0.36, 1];

export const viewportConfig = {
  once: true,
  amount: 0.18,
};

export const fadeUpVariant = {
  hidden: { opacity: 0, y: 28 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      delay,
      ease: EASING,
    },
  }),
};

export const fadeInVariant = {
  hidden: { opacity: 0 },
  visible: (delay = 0) => ({
    opacity: 1,
    transition: {
      duration: 0.55,
      delay,
      ease: EASING,
    },
  }),
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: (stagger = 0.08) => ({
    opacity: 1,
    transition: {
      staggerChildren: stagger,
      delayChildren: 0.08,
    },
  }),
};

export const scaleRevealVariant = {
  hidden: { opacity: 0, scale: 0.94, y: 18 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: EASING,
    },
  },
};

export const textLineReveal = {
  hidden: { opacity: 0, y: '100%' },
  visible: (delay = 0) => ({
    opacity: 1,
    y: '0%',
    transition: {
      duration: 0.7,
      delay,
      ease: EASING,
    },
  }),
};

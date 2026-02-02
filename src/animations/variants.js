const base = {
  duration: 0.9,
  ease: "easeOut",
};

export const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: base },
};

export const fadeDown = {
  hidden: { opacity: 0, y: -40 },
  visible: { opacity: 1, y: 0, transition: base },
};

export const fadeLeft = {
  hidden: { opacity: 0, x: 60 },
  visible: { opacity: 1, x: 0, transition: base },
};

export const fadeRight = {
  hidden: { opacity: 0, x: -60 },
  visible: { opacity: 1, x: 0, transition: base },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: { opacity: 1, scale: 1, transition: base },
};

export const flipInX = {
  hidden: { opacity: 0, rotateX: -60 },
  visible: {
    opacity: 1,
    rotateX: 0,
    transition: { duration: 1.1, ease: "easeOut" },
  },
};

export const PHOTOS = {
  table: {
    src: "/images/students/kitchen-table.jpg",
    alt: "Haylee teaching around the kitchen table",
    caption: "Around the table",
    wide: true,
  },
  whisks: {
    src: "/images/students/whisks.jpg",
    alt: "Students mixing dough with whisks at the kitchen table",
    caption: "Mixing together",
    wide: true,
  },
  starter: {
    src: "/images/students/starter-jar.jpg",
    alt: "A baker checking the aroma of a cup of starter",
    caption: "Meet the starter",
  },
  mixing: {
    src: "/images/students/mixing.jpg",
    alt: "A smiling baker mixing the dough by hand",
    caption: "Hands in the dough",
  },
  folding: {
    src: "/images/students/folding-together.jpg",
    alt: "Haylee showing a student how to stretch dough over a bowl",
    caption: "In the kitchen",
  },
  stretching: {
    src: "/images/students/stretching.webp",
    alt: "A student stretches a long ribbon of dough above a mixing bowl",
    caption: "Stretch & fold",
  },
  shaping: {
    src: "/images/students/shaping.webp",
    alt: "A student cups a ball of dough on the kitchen counter",
    caption: "Shaping",
  },
  basket: {
    src: "/images/students/banneton.jpg",
    alt: "A student preparing a cloth-lined proofing basket",
    caption: "Ready to proof",
  },
  scoring: {
    src: "/images/students/scoring.webp",
    alt: "A student scores the surface of a floured loaf on parchment",
    caption: "Scoring",
  },
  bowls: {
    src: "/images/students/class-bowls.webp",
    alt: "Haylee with four bakers holding bowls of dough",
    caption: "",
    wide: true,
  },
  group: {
    src: "/images/students/class-table.webp",
    alt: "Haylee and three students smiling behind their mixing bowls",
    caption: "",
    wide: true,
  },
};

export const CLASS_PHOTOS = Object.values(PHOTOS);
export const CLASS_STEPS = [PHOTOS.stretching, PHOTOS.shaping, PHOTOS.scoring];

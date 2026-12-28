export type Testimonial = {
  quote: string;
  name: string;
  /** What they ate, for example "Paneer Momos". */
  dish: string;
  image: string;
};

/**
 * Real customer reviews only, shared with their permission. Add three here and
 * they replace the invitation cards on the live site.
 */
export const testimonials: Testimonial[] = [];

/** Shown while developing, so the design can be judged. Never on the live site. */
export const sampleTestimonials: Testimonial[] = [
  {
    quote: "Sample text. A customer’s own words about the paneer momos go here, in two or three short lines.",
    name: "Customer name",
    dish: "Paneer Momos",
    image: "/images/category-momos.webp",
  },
  {
    quote: "Sample text. This one could be about the crunch, the chutney, or who they shared the plate with.",
    name: "Customer name",
    dish: "Kurkure Momos",
    image: "/images/menu-kurkure.webp",
  },
  {
    quote: "Sample text. A short, honest line about the cold coffee works well as the last card.",
    name: "Customer name",
    dish: "Chocolate Cold Coffee",
    image: "/images/gallery-03.webp",
  },
];

/** Shown on the live site until there are real reviews. */
export const invitations = [
  {
    title: "How were the Paneer Momos?",
    text: "Too good to share, or gone before you could? Tell us.",
    image: "/images/category-momos.webp",
  },
  {
    title: "Heard the Kurkure crunch?",
    text: "Post your loudest bite and tag us in it.",
    image: "/images/menu-kurkure.webp",
  },
  {
    title: "Classic or Chocolate?",
    text: "Pick your cold coffee side. We’re listening.",
    image: "/images/gallery-03.webp",
  },
];

/**
 * The KTL Bite's menu. Items and prices come from the official menu poster.
 * Change a name or price here and it updates everywhere on the site.
 */
export type MenuCategoryId = "momos" | "kurkure" | "snacks" | "drinks";

export type MenuItem = {
  name: string;
  /** Prices in rupees, in the order printed on the menu. */
  prices: number[];
  /** Shown after the price, for example "box" gives ₹30/box. */
  unit?: "pc" | "box";
};

export type MenuCategory = {
  id: MenuCategoryId;
  name: string;
  /** Column headings. Leave out when the printed menu has none. */
  columns?: string[];
  note: string;
  image: { src: string; alt: string };
  items: MenuItem[];
};

export const menu: MenuCategory[] = [
  {
    id: "momos",
    name: "Momos",
    columns: ["Half", "Full"],
    note: "All prices in rupees.",
    image: {
      src: "/images/category-momos.webp",
      alt: "Three steamed momos on a dark plate, one topped with red chutney",
    },
    items: [
      { name: "Cabbage Momos", prices: [30, 50] },
      { name: "Soyabean Momos", prices: [30, 50] },
      { name: "Mix Veg Momos", prices: [30, 50] },
      { name: "Paneer Momos", prices: [50, 90] },
    ],
  },
  {
    id: "kurkure",
    name: "Kurkure Momos",
    // The poster prints two prices here without Half/Full labels.
    note: "Two prices shown as printed on our menu.",
    image: {
      src: "/images/menu-kurkure.webp",
      alt: "Crunchy golden kurkure momos, one opened to show cheese and corn",
    },
    items: [
      { name: "Cheese Corn Momos", prices: [60, 110] },
      { name: "Soyabean Momos", prices: [50, 90] },
      { name: "Roll", prices: [30], unit: "pc" },
    ],
  },
  {
    id: "snacks",
    name: "Snacks",
    columns: ["Price"],
    note: "All prices in rupees.",
    image: {
      src: "/images/category-snacks.webp",
      alt: "Seasoned potato fingers in a metal cup with red chutney",
    },
    items: [
      { name: "Finger", prices: [30], unit: "box" },
      { name: "Burger", prices: [49], unit: "pc" },
      { name: "Sandwich", prices: [49], unit: "pc" },
      { name: "Roll", prices: [20], unit: "pc" },
    ],
  },
  {
    id: "drinks",
    name: "Drinks",
    columns: ["Price"],
    note: "All prices in rupees.",
    image: {
      src: "/images/category-drinks.webp",
      alt: "A tall glass of frothy cold coffee",
    },
    items: [
      { name: "Classic Cold Coffee", prices: [49] },
      { name: "Chocolate Cold Coffee", prices: [69] },
    ],
  },
];

export const formatPrice = (price: number, unit?: MenuItem["unit"]) =>
  `₹${price}${unit ? `/${unit}` : ""}`;

/** Photo cards in "What's on the Menu?". Each opens a category of the menu. */
export const showcase: {
  name: string;
  opens: MenuCategoryId;
  image: string;
}[] = [
  { name: "Momos", opens: "momos", image: "/images/category-momos.webp" },
  { name: "Snacks", opens: "snacks", image: "/images/category-snacks.webp" },
  { name: "Burgers", opens: "snacks", image: "/images/category-burger.webp" },
  { name: "Rolls", opens: "snacks", image: "/images/category-rolls.webp" },
  { name: "Drinks", opens: "drinks", image: "/images/category-drinks.webp" },
];

export const bestSellers: {
  name: string;
  opens: MenuCategoryId;
  image: string;
}[] = [
  { name: "Classic Momos", opens: "momos", image: "/images/bestseller-momos.webp" },
  { name: "Crispy Snacks", opens: "snacks", image: "/images/bestseller-snacks.webp" },
  { name: "Loaded Burger", opens: "snacks", image: "/images/bestseller-burger.webp" },
  { name: "Spicy Rolls", opens: "snacks", image: "/images/bestseller-rolls.webp" },
];

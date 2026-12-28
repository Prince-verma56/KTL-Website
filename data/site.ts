export const navLinks = [
  { label: "Home", id: "home" },
  { label: "Menu", id: "menu" },
  { label: "Our Story", id: "story" },
  { label: "Gallery", id: "gallery" },
  { label: "Contact", id: "contact" },
] as const;

/** Official accounts only. Add a platform here once its real URL is confirmed. */
export const socialLinks = [
  { platform: "instagram", label: "Instagram", url: "https://www.instagram.com/ktlbites/" },
  { platform: "youtube", label: "YouTube", url: "https://www.youtube.com/@ktlbites" },
] as const;

export const instagram = socialLinks[0];

export const location = {
  short: "Township Mathura",
  lines: ["Township Mathura,", "Mathura, UP"],
  /** Searches for the area on the menu poster, not an exact shop address. */
  directionsUrl:
    "https://www.google.com/maps/search/?api=1&query=Township%2C%20Mathura%20281006",
};

export const gallery = [
  { src: "/images/gallery-04.webp", width: 1536, height: 1024, alt: "Rows of momos steaming in a steel steamer" },
  { src: "/images/menu-kurkure.webp", width: 1024, height: 1280, alt: "Crunchy golden kurkure momos, one opened to show cheese and corn" },
  { src: "/images/gallery-02.webp", width: 1024, height: 1280, alt: "Grilled vegetable sandwich cut into two triangles" },
  { src: "/images/gallery-03.webp", width: 1024, height: 1280, alt: "Chocolate cold coffee with chocolate streaks in the glass" },
  { src: "/images/gallery-01.webp", width: 1536, height: 1024, alt: "Plate of eight momos arranged around a bowl of red chutney" },
];

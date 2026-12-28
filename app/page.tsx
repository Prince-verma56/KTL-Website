import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { BestSellers } from "@/components/sections/best-sellers";
import { FoodGallery } from "@/components/sections/food-gallery";
import { Hero } from "@/components/sections/hero";
import { Location } from "@/components/sections/location";
import { MenuCategories } from "@/components/sections/menu-categories";
import { MenuExperience } from "@/components/sections/menu-experience";
import { Newsletter } from "@/components/sections/newsletter";
import { OurStory } from "@/components/sections/our-story";
import { Testimonials } from "@/components/sections/testimonials";
import { Preloader } from "@/components/sections/preloader";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="fixed top-3 left-3 z-60 -translate-y-24 rounded-full bg-charcoal px-6 py-3 font-bold text-white focus:translate-y-0"
      >
        Skip to content
      </a>
      <Preloader />
      <Navbar />
      <main id="main">
        <Hero />
        <MenuCategories />
        <MenuExperience />
        <OurStory />
        <BestSellers />
        <Testimonials />
        <Location />
        <FoodGallery />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}

import { Hero } from "@/components/home/Hero";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { BrandStory } from "@/components/home/BrandStory";
import { NewArrivals } from "@/components/home/NewArrivals";
import { BridalCampaign } from "@/components/home/BridalCampaign";
import { WhyAurelia } from "@/components/home/WhyAurelia";
import { Testimonials } from "@/components/home/Testimonials";
import { Newsletter } from "@/components/home/Newsletter";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoryGrid />
      <FeaturedProducts />
      <BrandStory />
      <NewArrivals />
      <BridalCampaign />
      <WhyAurelia />
      <Testimonials />
      <Newsletter />
    </>
  );
}

import { apiFetch } from "@/lib/api";
import { CATEGORIES } from "@/lib/categories";
import { FALLBACK_REVIEWS } from "@/lib/reviews";
import HeroBanner from "@/components/home/HeroBanner";
import FeaturedEquipment from "@/components/home/FeaturedEquipment";
import CategoryGrid from "@/components/home/CategoryGrid";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import HowItWorks from "@/components/home/HowItWorks";
import ReviewsSection from "@/components/home/ReviewsSection";
import OwnerCTA from "@/components/home/OwnerCTA";
import FAQSection from "@/components/home/FAQSection";

export const dynamic = "force-dynamic";

async function safeFetch(path, fallback) {
  try {
    return await apiFetch(path);
  } catch {
    return fallback;
  }
}

export default async function HomePage() {
  const [featured, reviews, categoryStats] = await Promise.all([
    safeFetch("/api/equipment/featured?limit=6", []),
    safeFetch("/api/reviews", []),
    safeFetch("/api/equipment/categories", []),
  ]);

  const counts = new Map(
    (Array.isArray(categoryStats) ? categoryStats : []).map((item) => [item.category, item.count]),
  );
  const categories = CATEGORIES.map((category) => ({
    ...category,
    count: counts.get(category.name) || 0,
  }));

  const reviewItems = Array.isArray(reviews) && reviews.length ? reviews : FALLBACK_REVIEWS;
  const featuredItems = Array.isArray(featured) ? featured : [];

  return (
    <>
      <HeroBanner featured={featuredItems[0]} />
      <FeaturedEquipment items={featuredItems.slice(0, 6)} />
      <CategoryGrid categories={categories} />
      <WhyChooseUs />
      <HowItWorks />
      <ReviewsSection reviews={reviewItems.slice(0, 4)} />
      <OwnerCTA />
      <FAQSection />
    </>
  );
}

import type { Category, CategorySlug } from "@/types";

export const categories: Category[] = [
  {
    slug: "gold",
    name: "Gold Jewellery",
    tagline: "22k & 18k timeless gold",
    description:
      "Heirloom-worthy gold pieces crafted with precision — from everyday elegance to ceremonial statement.",
    image: "/images/cat-gold.svg",
    subcategories: [
      { name: "Gold Rings", slug: "gold-rings" },
      { name: "Gold Necklaces", slug: "gold-necklaces" },
      { name: "Gold Earrings", slug: "gold-earrings" },
      { name: "Gold Bracelets", slug: "gold-bracelets" },
      { name: "Gold Bangles", slug: "gold-bangles" },
    ],
  },
  {
    slug: "diamond",
    name: "Diamond Jewellery",
    tagline: "Brilliance, captured forever",
    description:
      "Carefully selected diamond jewellery where every stone is chosen for fire, clarity and character.",
    image: "/images/cat-diamond.svg",
    subcategories: [
      { name: "Diamond Rings", slug: "diamond-rings" },
      { name: "Diamond Necklaces", slug: "diamond-necklaces" },
      { name: "Diamond Earrings", slug: "diamond-earrings" },
      { name: "Diamond Bracelets", slug: "diamond-bracelets" },
    ],
  },
  {
    slug: "silver",
    name: "Silver Jewellery",
    tagline: "Sterling elegance, every day",
    description:
      "925 sterling silver designs with contemporary lines — refined pieces for daily wear and gifting.",
    image: "/images/cat-silver.svg",
    subcategories: [
      { name: "Silver Rings", slug: "silver-rings" },
      { name: "Silver Chains", slug: "silver-chains" },
      { name: "Silver Earrings", slug: "silver-earrings" },
      { name: "Silver Bracelets", slug: "silver-bracelets" },
    ],
  },
  {
    slug: "artificial",
    name: "Artificial Jewellery",
    tagline: "Fashion-forward, budget-friendly",
    description:
      "On-trend fashion jewellery with the AURELIA finish — statement pieces that never compromise on style.",
    image: "/images/cat-artificial.svg",
    subcategories: [
      { name: "Fashion Rings", slug: "fashion-rings" },
      { name: "Statement Necklaces", slug: "statement-necklaces" },
      { name: "Earrings", slug: "earrings" },
      { name: "Bangles", slug: "bangles" },
      { name: "Jewellery Sets", slug: "jewellery-sets" },
    ],
  },
  {
    slug: "bridal",
    name: "Bridal Jewellery",
    tagline: "For the day you remember forever",
    description:
      "Museum-grade bridal sets inspired by Mughal artistry — polki, kundan and gold for your most treasured day.",
    image: "/images/cat-bridal.svg",
    subcategories: [
      { name: "Bridal Sets", slug: "bridal-sets" },
      { name: "Wedding Jewellery", slug: "wedding-jewellery" },
      { name: "Engagement Rings", slug: "engagement-rings" },
      { name: "Traditional Jewellery", slug: "traditional-jewellery" },
    ],
  },
  {
    slug: "mens",
    name: "Men's Jewellery",
    tagline: "Refined strength",
    description:
      "Bold yet disciplined design for the modern gentleman — chains, rings, bracelets and cufflinks.",
    image: "/images/cat-mens.svg",
    subcategories: [
      { name: "Chains", slug: "chains" },
      { name: "Rings", slug: "rings" },
      { name: "Bracelets", slug: "bracelets" },
      { name: "Cufflinks", slug: "cufflinks" },
    ],
  },
];

export const categoryMap: Record<CategorySlug, Category> = Object.fromEntries(
  categories.map((c) => [c.slug, c]),
) as Record<CategorySlug, Category>;

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

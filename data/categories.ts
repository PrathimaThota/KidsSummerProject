import type { LucideIcon } from "lucide-react";
import { BookOpenCheck, Bus, Palette, Volleyball } from "lucide-react";
import { detailPageThemes } from "../components/detail-page-themes";

export type CategorySlug =
  | "summer-assignments"
  | "sports"
  | "art-and-craft"
  | "summer-tour";

type DetailLayout = "grid" | "list";

export type CategoryConfig = {
  slug: CategorySlug;
  title: string;
  homeDescription: string;
  pageDescription?: string;
  icon: LucideIcon;
  detailLabel: string;
  detailLayout: DetailLayout;
  detailItems: Array<{
    title: string;
    description?: string;
  }>;
  theme: (typeof detailPageThemes)[keyof typeof detailPageThemes];
};

export const categories: CategoryConfig[] = [
  {
    slug: "summer-assignments",
    title: "Summer Assignments",
    homeDescription:
      "Stay sharp with engaging projects and reading goals for the break.",
    icon: BookOpenCheck,
    detailLabel: "Summer assignment list",
    detailLayout: "list",
    detailItems: [
      { title: "Read two chapter books and write a one-page reflection for each." },
      { title: "Complete a daily math puzzle challenge for 20 days." },
      { title: "Create a science scrapbook using 10 summer observations." },
      { title: "Practice handwriting or typing for 15 minutes every day." },
    ],
    theme: detailPageThemes.summerAssignments,
  },
  {
    slug: "sports",
    title: "Sports",
    homeDescription:
      "Discover energetic activities from camps to daily fitness challenges.",
    pageDescription: "Choose your favorite summer sports and stay active all season.",
    icon: Volleyball,
    detailLabel: "Sports activity list",
    detailLayout: "grid",
    detailItems: [
      {
        title: "Basketball Camp",
        description: "Improve shooting, dribbling, and team strategy skills.",
      },
      {
        title: "Swimming Lessons",
        description: "Build confidence and endurance with guided pool sessions.",
      },
      {
        title: "Morning Yoga",
        description: "Boost flexibility and focus with sunrise yoga routines.",
      },
      {
        title: "Mini Soccer League",
        description: "Join friendly matches and teamwork-based drills each week.",
      },
    ],
    theme: detailPageThemes.sports,
  },
  {
    slug: "art-and-craft",
    title: "Art and Craft",
    homeDescription:
      "Create, paint, and build with colorful hands-on artistic experiences.",
    icon: Palette,
    detailLabel: "Art projects",
    detailLayout: "grid",
    detailItems: [
      { title: "Nature Collage", description: "Level: Beginner · Duration: 45 min" },
      {
        title: "Clay Mini Sculptures",
        description: "Level: Intermediate · Duration: 60 min",
      },
      {
        title: "Watercolor Postcards",
        description: "Level: Beginner · Duration: 30 min",
      },
      {
        title: "DIY Paper Lanterns",
        description: "Level: Intermediate · Duration: 50 min",
      },
    ],
    theme: detailPageThemes.artAndCraft,
  },
  {
    slug: "summer-tour",
    title: "Summer Tour",
    homeDescription:
      "Plan exciting trips, local adventures, and memorable summer outings.",
    icon: Bus,
    detailLabel: "Tour plans",
    detailLayout: "list",
    detailItems: [
      { title: "Museum Visit", description: "Monday at 10:00 AM" },
      { title: "Hiking Trip", description: "Wednesday at 7:00 AM" },
      { title: "Botanical Garden", description: "Friday at 9:30 AM" },
      { title: "Beach Picnic", description: "Saturday at 4:00 PM" },
    ],
    theme: detailPageThemes.summerTour,
  },
];

function validateCategoriesConfig(config: CategoryConfig[]): void {
  const seenSlugs = new Set<CategorySlug>();

  for (const category of config) {
    if (seenSlugs.has(category.slug)) {
      throw new Error(`Duplicate category slug found: ${category.slug}`);
    }
    seenSlugs.add(category.slug);

    if (!category.title.trim()) {
      throw new Error(`Category "${category.slug}" is missing a title.`);
    }

    if (!category.homeDescription.trim()) {
      throw new Error(`Category "${category.slug}" is missing a homeDescription.`);
    }

    if (!category.detailLabel.trim()) {
      throw new Error(`Category "${category.slug}" is missing a detailLabel.`);
    }

    if (category.detailItems.length === 0) {
      throw new Error(`Category "${category.slug}" must include at least one detail item.`);
    }

    for (const item of category.detailItems) {
      if (!item.title.trim()) {
        throw new Error(`Category "${category.slug}" has a detail item with an empty title.`);
      }
    }
  }
}

if (process.env.NODE_ENV !== "production") {
  validateCategoriesConfig(categories);
}

export const categoryBySlug: Record<CategorySlug, CategoryConfig> = categories.reduce(
  (acc, category) => {
    acc[category.slug] = category;
    return acc;
  },
  {} as Record<CategorySlug, CategoryConfig>,
);

export interface Creator {
  slug: string;
  name: string;
  handle: string;
  avatar: string; // emoji
  gradient: string; // tailwind gradient classes
  bio: string;
  category: string;
  followers: number;
  recipes: number;
  rating: number;
  tiers: SubscriptionTierData[];
  wishlistSlug?: string;
}

export interface SubscriptionTierData {
  name: string;
  price: number;
  perks: string[];
  highlight?: boolean;
}

export interface Recipe {
  id: string;
  title: string;
  emoji: string;
  gradient: string;
  creatorSlug: string;
  creatorName: string;
  category: string;
  difficulty: "Easy" | "Medium" | "Hard";
  prepTime: string;
  cookTime: string;
  servings: number;
  description: string;
  ingredients: string[];
  steps: string[];
  tags: string[];
}

export interface WishlistItem {
  id: string;
  name: string;
  emoji: string;
  gradient: string;
  price: number;
  category: string;
  description: string;
  claimed: boolean;
  creatorSlug: string;
  creatorName: string;
}

export interface Plan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  highlight?: boolean;
}

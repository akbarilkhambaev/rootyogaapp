// ─── Practice ────────────────────────────────────────────────────────────────
export type PracticeCategory =
  | "Hatha"
  | "Vinyasa"
  | "Power"
  | "Restorative"
  | "Yin"
  | "Prenatal"
  | "Meditation";

export type PracticeLevel =
  | "Foundation"
  | "Intermediate"
  | "Advanced"
  | "All Levels";

export interface Practice {
  id: string;
  title: string;
  description: string;
  category: PracticeCategory;
  level: PracticeLevel;
  duration: number; // minutes
  instructor: string;
  rating: number;
  reviewCount: number;
  videoUrl?: string;
  thumbnailUrl: string;
  tags: string[];
  isNew?: boolean;
  isFavorited?: boolean;
  progress?: number; // 0–100 (continue watching)
}

// ─── Recipe ──────────────────────────────────────────────────────────────────
export type RecipeCategory = "Smoothie" | "Bowl" | "Salad" | "Tea" | "Soup" | "Snack";

export interface Recipe {
  id: string;
  title: string;
  description: string;
  prepTime: number; // minutes
  difficulty: "Easy" | "Medium" | "Hard";
  category: RecipeCategory;
  imageUrl: string;
  tags: string[];
}

// ─── User ─────────────────────────────────────────────────────────────────────
export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  avatarUrl?: string;
  subscriptionStatus: "free" | "monthly" | "annual" | null;
  joinedAt: string;
  streakDays: number;
  totalPracticeMinutes: number;
}

// ─── Subscription ─────────────────────────────────────────────────────────────
export interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  interval: "month" | "year";
  features: string[];
  isPopular?: boolean;
}

// ─── Supabase DB row types ─────────────────────────────────────────────────────
export interface DbProfile {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  subscription_status: "free" | "monthly" | "annual" | null;
  streak_days: number;
  total_practice_minutes: number;
  created_at: string;
}

export interface DbPractice {
  id: string;
  title: string;
  description: string;
  category: string;
  level: string;
  duration_minutes: number;
  instructor: string;
  rating: number;
  review_count: number;
  video_url: string | null;
  thumbnail_url: string;
  tags: string[];
  is_published: boolean;
  created_at: string;
}

export interface DbRecipe {
  id: string;
  title: string;
  description: string;
  prep_time_minutes: number;
  difficulty: string;
  category: string;
  image_url: string;
  tags: string[];
  is_published: boolean;
  created_at: string;
}

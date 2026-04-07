import { Practice, Recipe, SubscriptionPlan } from "./types";

// ─── Yoga Practices ───────────────────────────────────────────────────────────
export const MOCK_PRACTICES: Practice[] = [
  {
    id: "1",
    title: "Rooted Strength Hatha",
    description:
      "A foundational practice focusing on grounding asanas and deep diaphragmatic breathing to build stability and mental focus.",
    category: "Hatha",
    level: "Foundation",
    duration: 45,
    instructor: "Amara Singh",
    rating: 4.9,
    reviewCount: 128,
    thumbnailUrl: "https://picsum.photos/seed/hatha/800/1000",
    tags: ["grounding", "breathing", "foundation"],
    isNew: true,
  },
  {
    id: "2",
    title: "Vinyasa Breath Flow",
    description:
      "Synchronize movement with breath in this continuous flow designed to build heat, focus, and fluid grace.",
    category: "Vinyasa",
    level: "Intermediate",
    duration: 30,
    instructor: "Lena Marsh",
    rating: 4.8,
    reviewCount: 214,
    thumbnailUrl: "https://picsum.photos/seed/vinyasa/800/1000",
    tags: ["flow", "breath", "heat"],
    progress: 25,
  },
  {
    id: "3",
    title: "Lunar Restoration",
    description:
      "A gentle series using props to support the body, perfect for deep nervous system relaxation and surrender.",
    category: "Restorative",
    level: "All Levels",
    duration: 60,
    instructor: "Amara Singh",
    rating: 5.0,
    reviewCount: 97,
    thumbnailUrl: "https://picsum.photos/seed/restorative/800/1000",
    tags: ["relaxation", "props", "nervous system"],
    progress: 75,
  },
  {
    id: "4",
    title: "Earthen Core Strength",
    description:
      "Intense focus on stability and core engagement to build functional physical power from the inside out.",
    category: "Power",
    level: "Advanced",
    duration: 20,
    instructor: "Kai River",
    rating: 4.7,
    reviewCount: 83,
    thumbnailUrl: "https://picsum.photos/seed/power/800/1000",
    tags: ["core", "strength", "advanced"],
  },
  {
    id: "5",
    title: "Deep Tissue Yin",
    description:
      "Long-held floor poses targeting connective tissue and increasing joint mobility with meditative stillness.",
    category: "Yin",
    level: "Intermediate",
    duration: 75,
    instructor: "Lena Marsh",
    rating: 4.9,
    reviewCount: 156,
    thumbnailUrl: "https://picsum.photos/seed/yin/800/1000",
    tags: ["flexibility", "connective tissue", "stillness"],
    isNew: true,
  },
  {
    id: "6",
    title: "Morning Sun Awakening",
    description:
      "Start your day with gentle spine mobility and sun salutations to wake the body and set an intentional tone.",
    category: "Vinyasa",
    level: "Foundation",
    duration: 15,
    instructor: "Amara Singh",
    rating: 4.9,
    reviewCount: 302,
    thumbnailUrl: "https://picsum.photos/seed/morning/800/1000",
    tags: ["morning", "sun salutation", "energizing"],
    progress: 50,
  },
  {
    id: "7",
    title: "Prenatal Earth Cradle",
    description:
      "Nurturing practices tailored for every stage of pregnancy, honouring the body's transformation.",
    category: "Prenatal",
    level: "All Levels",
    duration: 40,
    instructor: "Lena Marsh",
    rating: 4.8,
    reviewCount: 61,
    thumbnailUrl: "https://picsum.photos/seed/prenatal/800/1000",
    tags: ["prenatal", "gentle", "nurturing"],
  },
  {
    id: "8",
    title: "Evening Nervous System Reset",
    description:
      "Wind down with this calming sequence designed to shift the nervous system into rest-and-digest mode.",
    category: "Restorative",
    level: "Foundation",
    duration: 35,
    instructor: "Kai River",
    rating: 4.9,
    reviewCount: 188,
    thumbnailUrl: "https://picsum.photos/seed/evening/800/1000",
    tags: ["evening", "stress relief", "calm"],
  },
];

export const MOCK_FEATURED_PRACTICE = MOCK_PRACTICES[0];

export const CONTINUE_WATCHING = MOCK_PRACTICES.filter((p) => p.progress);

// ─── Recipes ──────────────────────────────────────────────────────────────────
export const MOCK_RECIPES: Recipe[] = [
  {
    id: "1",
    title: "Radiant Green Smoothie Bowl",
    description:
      "A vibrant bowl packed with spirulina, banana, and fresh greens topped with berries, seeds, and edible flowers.",
    prepTime: 15,
    difficulty: "Easy",
    category: "Smoothie",
    imageUrl: "https://picsum.photos/seed/smoothie/600/700",
    tags: ["vegan", "energizing", "breakfast"],
  },
  {
    id: "2",
    title: "Warm Quinoa & Root Earth Salad",
    description:
      "Roasted root vegetables and protein-rich quinoa with a tahini-lemon dressing and toasted pumpkin seeds.",
    prepTime: 25,
    difficulty: "Medium",
    category: "Salad",
    imageUrl: "https://picsum.photos/seed/quinoa/600/700",
    tags: ["protein", "grounding", "plant-based"],
  },
  {
    id: "3",
    title: "Nightfall Lavender & Tulsi Infusion",
    description:
      "A calming herbal tea blend with lavender, holy basil, and chamomile to prepare the body for deep sleep.",
    prepTime: 10,
    difficulty: "Easy",
    category: "Tea",
    imageUrl: "https://picsum.photos/seed/lavender/600/700",
    tags: ["sleep", "relaxation", "herbal"],
  },
  {
    id: "4",
    title: "Golden Turmeric Oat Bowl",
    description:
      "Warming oats with turmeric, cinnamon, coconut milk, and a drizzle of raw honey for an anti-inflammatory start.",
    prepTime: 10,
    difficulty: "Easy",
    category: "Bowl",
    imageUrl: "https://picsum.photos/seed/oats/600/700",
    tags: ["anti-inflammatory", "warming", "breakfast"],
  },
  {
    id: "5",
    title: "Miso & Mung Bean Detox Soup",
    description:
      "A cleansing Japanese-inspired broth with detoxifying mung beans, ginger, and sea vegetables.",
    prepTime: 30,
    difficulty: "Medium",
    category: "Soup",
    imageUrl: "https://picsum.photos/seed/miso/600/700",
    tags: ["detox", "gut health", "warming"],
  },
  {
    id: "6",
    title: "Ashwagandha Cacao Bites",
    description:
      "No-bake energy balls with ashwagandha, cacao, dates, and almond butter for sustained focus.",
    prepTime: 20,
    difficulty: "Easy",
    category: "Snack",
    imageUrl: "https://picsum.photos/seed/cacao/600/700",
    tags: ["adaptogen", "energy", "no-bake"],
  },
];

// ─── Subscription Plans ───────────────────────────────────────────────────────
export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: "free",
    name: "Seed",
    price: 0,
    interval: "month",
    features: [
      "3 free practices per month",
      "Access to the recipe library",
      "Monthly community newsletter",
    ],
  },
  {
    id: "monthly",
    name: "Root",
    price: 18,
    interval: "month",
    features: [
      "Unlimited access to all practices",
      "Full recipe & nutrition library",
      "Progress tracking & streaks",
      "New content every week",
      "Offline downloads (mobile)",
    ],
    isPopular: true,
  },
  {
    id: "annual",
    name: "Grove",
    price: 144,
    interval: "year",
    features: [
      "Everything in Root, plus:",
      "Save 33% vs monthly",
      "Priority access to live sessions",
      "1-on-1 teacher consultation (annual)",
      "Exclusive annual members content",
    ],
  },
];

// ─── Yoga Styles for Explore section ────────────────────────────────────────
export const YOGA_STYLES = [
  {
    id: "hatha",
    name: "Hatha",
    description: "Traditional postures held for longer to build stability and mental focus.",
    imageUrl: "https://picsum.photos/seed/style-hatha/800/600",
    span: "col-span-2",
  },
  {
    id: "vinyasa",
    name: "Vinyasa",
    description: "Dynamic sequences synchronized with the breath.",
    imageUrl: "https://picsum.photos/seed/style-vinyasa/800/600",
    span: "col-span-1",
  },
  {
    id: "power",
    name: "Power",
    description: "Strength-focused practices to challenge the body.",
    imageUrl: "https://picsum.photos/seed/style-power/800/600",
    span: "col-span-1",
  },
  {
    id: "prenatal",
    name: "Prenatal",
    description: "Nurturing practices for every stage of motherhood.",
    imageUrl: "https://picsum.photos/seed/style-prenatal/1200/600",
    span: "col-span-4",
  },
];

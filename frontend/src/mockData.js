// Mock data for Lunar Sisters app
export const mockMoonPhases = [
  { date: "2025-01-15", phase: "New Moon", cycle_day: 1, energy: "New beginnings, setting intentions" },
  { date: "2025-01-16", phase: "Waxing Crescent", cycle_day: 2, energy: "Growth, manifestation" },
  { date: "2025-01-17", phase: "Waxing Crescent", cycle_day: 3, energy: "Building momentum" },
  { date: "2025-01-18", phase: "First Quarter", cycle_day: 4, energy: "Taking action, overcoming challenges" },
  { date: "2025-01-19", phase: "Waxing Gibbous", cycle_day: 5, energy: "Refinement, persistence" },
  { date: "2025-01-20", phase: "Full Moon", cycle_day: 6, energy: "Completion, release, peak power" },
  { date: "2025-01-21", phase: "Waning Gibbous", cycle_day: 7, energy: "Gratitude, sharing wisdom" }
];

export const mockCrystals = [
  {
    name: "Rose Quartz",
    meaning: "Self-love and emotional healing",
    placement: "Keep near your heart or on your nightstand",
    image: "https://images.unsplash.com/photo-1585383234137-2367d3c5302d",
    chakra: "Heart Chakra",
    properties: ["Love", "Compassion", "Emotional Healing"]
  },
  {
    name: "Amethyst",
    meaning: "Spiritual protection and intuition",
    placement: "Under your pillow or in meditation space",
    image: "https://images.unsplash.com/photo-1679395283817-39f56e249ea6",
    chakra: "Crown Chakra",
    properties: ["Intuition", "Protection", "Clarity"]
  },
  {
    name: "Clear Quartz",
    meaning: "Amplification and clarity",
    placement: "Anywhere you need to amplify energy",
    image: "https://images.pexels.com/photos/1573236/pexels-photo-1573236.jpeg",
    chakra: "All Chakras",
    properties: ["Amplification", "Clarity", "Healing"]
  },
  {
    name: "Citrine",
    meaning: "Abundance and manifestation",
    placement: "In your wealth corner or workspace",
    image: "https://images.pexels.com/photos/4040567/pexels-photo-4040567.jpeg",
    chakra: "Solar Plexus",
    properties: ["Abundance", "Confidence", "Joy"]
  }
];

export const mockTarotCards = [
  {
    name: "The Empress",
    meaning: "Embracing your feminine power and creativity",
    guidance: "Trust your intuition and nurture your dreams today",
    image: "https://images.unsplash.com/photo-1600429753199-5376c2738737",
    reversed: false,
    element: "Earth",
    keywords: ["Femininity", "Beauty", "Nature", "Nurturing"]
  },
  {
    name: "The High Priestess",
    meaning: "Trust your inner wisdom and intuition",
    guidance: "Listen to your inner voice, the answers are within you",
    image: "https://images.unsplash.com/photo-1600429991827-5224817554f8",
    reversed: false,
    element: "Water",
    keywords: ["Intuition", "Mystery", "Subconscious", "Inner Wisdom"]
  },
  {
    name: "Queen of Cups",
    meaning: "Emotional intelligence and compassion",
    guidance: "Lead with your heart while maintaining healthy boundaries",
    image: "https://images.unsplash.com/photo-1623230951203-1f8fa5298426",
    reversed: false,
    element: "Water",
    keywords: ["Compassion", "Intuition", "Emotional Mastery"]
  }
];

export const mockDailyGuidance = {
  tea: {
    name: "Red Raspberry Leaf",
    benefits: "Supports reproductive health and menstrual comfort",
    preparation: "Steep 1 tsp in hot water for 5-7 minutes",
    image: "https://images.pexels.com/photos/1121123/pexels-photo-1121123.jpeg"
  },
  crystal: mockCrystals[0], // Rose Quartz as default
  tarot: mockTarotCards[0], // The Empress as default
  fruit: {
    name: "Pomegranate",
    benefits: "Rich in antioxidants, supports fertility",
    season: "Winter fruit, perfect for this time of year"
  },
  quote: "You are a divine feminine being, connected to the cycles of nature and the wisdom of the moon."
};

export const mockSexualHealthTips = [
  {
    id: 1,
    title: "Yoni Steaming Benefits",
    content: "Ancient practice that supports vaginal health through gentle herbal steam therapy. Use calendula, rose petals, and chamomile.",
    phase: "All phases",
    category: "Vaginal Health"
  },
  {
    id: 2,
    title: "Sacred Self-Touch",
    content: "Regular self-massage with coconut oil can increase body awareness and improve circulation to intimate areas.",
    phase: "Ovulatory",
    category: "Self-Care"
  },
  {
    id: 3,
    title: "Pelvic Floor Power",
    content: "Daily kegel exercises strengthen your pelvic floor, enhancing sensation and preventing incontinence.",
    phase: "All phases",
    category: "Physical Health"
  },
  {
    id: 4,
    title: "Libido & Moon Cycles",
    content: "Your desire naturally peaks during ovulation. Honor these rhythms instead of forcing constant availability.",
    phase: "Ovulatory",
    category: "Sexual Wellness"
  },
  {
    id: 5,
    title: "Boundary Setting",
    content: "Your 'no' is sacred. Practice saying it without explanation or apology - your body, your choice, always.",
    phase: "All phases",
    category: "Empowerment"
  }
];

export const mockEmpowermentTips = [
  {
    id: 1,
    title: "Reclaim Your Pleasure",
    content: "Your pleasure matters. Explore what feels good without shame. You deserve to experience joy in your body.",
    category: "Body Autonomy"
  },
  {
    id: 2,
    title: "Cycle Syncing Power",
    content: "Plan important meetings during ovulation when you're most confident. Use menstrual time for introspection and planning.",
    category: "Professional Life"
  },
  {
    id: 3,
    title: "Voice Your Needs",
    content: "Practice asking for what you want in all areas of life. Your desires and boundaries are valid and important.",
    category: "Communication"
  },
  {
    id: 4,
    title: "Sacred Sensuality",
    content: "Sensuality isn't just about sex - it's about fully experiencing life through your body. Dance, eat mindfully, feel textures.",
    category: "Mindful Living"
  },
  {
    id: 5,
    title: "Financial Goddess",
    content: "Take control of your finances. Money is energy - learn to receive it, save it, and invest in your dreams fearlessly.",
    category: "Financial Power"
  }
];

export const mockTransmutationTips = [
  {
    id: 1,
    title: "Alchemical Breathing",
    content: "Transform negative emotions through breath work. Inhale for 4, hold for 7, exhale for 8. Feel the energy shift within you.",
    element: "Air",
    practice: "Daily"
  },
  {
    id: 2,
    title: "Shadow Integration",
    content: "Your shadows are teachers. Journal about what triggers you - these are your gifts waiting to be reclaimed and transformed.",
    element: "Earth",
    practice: "Weekly"
  },
  {
    id: 3,
    title: "Energy Clearing Ritual",
    content: "Use sage, palo santo, or sound bowls to clear your energetic field. Visualize releasing what no longer serves your highest good.",
    element: "Fire",
    practice: "As needed"
  },
  {
    id: 4,
    title: "Water Ceremony",
    content: "Create sacred bath rituals with sea salt, rose petals, and essential oils. Let the water wash away old patterns and limiting beliefs.",
    element: "Water",
    practice: "Monthly"
  },
  {
    id: 5,
    title: "Ancestral Healing",
    content: "Honor your lineage while breaking generational patterns. Light candles for your ancestors and consciously choose to heal family wounds.",
    element: "Spirit",
    practice: "Seasonally"
  }
];

export const mockVeganRecipes = [
  {
    id: 1,
    name: "Aphrodite's Fire Bowl",
    category: "Dinner",
    ingredients: ["Roasted beets", "Pomegranate seeds", "Figs", "Walnuts", "Tahini dressing", "Fresh mint"],
    instructions: "Layer roasted beets with pomegranate and figs. Top with walnuts and drizzle with tahini.",
    moon_phase: "Full Moon",
    benefits: "Boosts circulation and supports reproductive health with iron-rich beets"
  },
  {
    id: 2,
    name: "Golden Goddess Latte",
    category: "Drinks",
    ingredients: ["Coconut milk", "Turmeric", "Ginger", "Maca powder", "Cinnamon", "Maple syrup"],
    instructions: "Blend all ingredients and heat gently. Maca supports hormonal balance and energy.",
    moon_phase: "New Moon",
    benefits: "Hormonal support and libido enhancement with adaptogenic maca"
  },
  {
    id: 3,
    name: "Crimson Power Smoothie",
    category: "Breakfast",
    ingredients: ["Dragon fruit", "Raspberries", "Cherry juice", "Cacao powder", "Chia seeds"],
    instructions: "Blend until creamy. The deep red color celebrates your life force energy.",
    moon_phase: "Menstrual",
    benefits: "Iron-rich fruits support menstrual health and energy"
  },
  {
    id: 4,
    name: "Empress Energy Bites",
    category: "Snacks",
    ingredients: ["Dates", "Raw cacao", "Rose petals", "Pistachios", "Coconut oil"],
    instructions: "Process dates and cacao, roll with rose petals and pistachios.",
    moon_phase: "Waxing Moon",
    benefits: "Natural energy boost with heart-opening rose and mood-lifting cacao"
  }
];

export const mockUserProfile = {
  id: "user123",
  username: "goddess_luna",
  email: "luna@example.com",
  avatar: "https://images.unsplash.com/photo-1503957572538-b54b4d85388b",
  bio: "Sacred feminine wellness enthusiast 🌙 Honoring my cycles and embracing my divine power ✨",
  birthDate: "1990-03-15",
  birthTime: "14:30",
  birthPlace: "New York, NY",
  preferences: {
    theme: "light",
    notifications: true,
    cycleReminders: true
  },
  cycleData: {
    lastPeriod: "2025-01-10",
    cycleLength: 28,
    currentDay: 5
  },
  subscription: {
    status: "active",
    tier: "premium"
  }
};

export const mockForumTopics = [
  {
    id: 1,
    title: "Moon Cycle Syncing - Share Your Experience",
    category: "Menstrual Health",
    author: "lunar_goddess",
    replies: 23,
    lastActivity: "2 hours ago",
    isPinned: true
  },
  {
    id: 2,
    title: "Favorite Crystals for Self-Love Work",
    category: "Crystal Healing",
    author: "crystal_queen",
    replies: 15,
    lastActivity: "4 hours ago",
    isPinned: false
  },
  {
    id: 3,
    title: "Yoni Steaming Results & Tips",
    category: "Sacred Sexuality",
    author: "sacred_sister",
    replies: 31,
    lastActivity: "1 day ago",
    isPinned: false
  }
];

export const mockCommunityPosts = [
  {
    id: 1,
    user: {
      username: "moon_child",
      avatar: "https://images.unsplash.com/photo-1612659513025-fe37f67574d6"
    },
    content: "Just completed my first full moon manifestation ritual! The energy was incredible. Feeling so aligned with my divine feminine power 🌕✨",
    images: ["https://images.unsplash.com/photo-1600429991827-5224817554f8"],
    likes: 47,
    comments: 8,
    timestamp: "3 hours ago"
  },
  {
    id: 2,
    user: {
      username: "sacred_waters",
      avatar: "https://images.unsplash.com/photo-1597206380158-1e9410c098e3"
    },
    content: "Today's rose quartz meditation was exactly what my heart needed. Self-love is a daily practice, sisters 💎💕",
    images: [],
    likes: 29,
    comments: 5,
    timestamp: "6 hours ago"
  }
];

export const getCurrentMoonPhase = () => {
  const today = new Date().toISOString().split('T')[0];
  return mockMoonPhases.find(phase => phase.date === today) || mockMoonPhases[0];
};

export const getTodaysCrystal = (userId = null) => {
  // In real app, this would be personalized based on user's birth chart/preferences
  const today = new Date().getDay();
  return mockCrystals[today % mockCrystals.length];
};

export const getTodaysTarot = (userId = null) => {
  // In real app, this would be personalized based on user's birth chart
  const today = new Date().getDay();
  return mockTarotCards[today % mockTarotCards.length];
};

export const getWaterIntakeGoal = () => 2500; // ml per day
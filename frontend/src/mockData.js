// Mock data for Yoni Garden app
export const mockMoonPhases = [
  { date: "2025-01-15", phase: "New Moon", cycle_day: 1, energy: "New beginnings, setting intentions" },
  { date: "2025-01-16", phase: "Waxing Crescent", cycle_day: 2, energy: "Growth, manifestation" },
  { date: "2025-01-17", phase: "Waxing Crescent", cycle_day: 3, energy: "Building momentum" },
  { date: "2025-01-18", phase: "First Quarter", cycle_day: 4, energy: "Taking action, overcoming challenges" },
  { date: "2025-01-19", phase: "Waxing Gibbous", cycle_day: 5, energy: "Refinement, persistence" },
  { date: "2025-01-20", phase: "Full Moon", cycle_day: 6, energy: "Completion, release, peak power" },
  { date: "2025-01-21", phase: "Waning Gibbous", cycle_day: 7, energy: "Gratitude, sharing wisdom" }
];

export const mockDailyGuidance = {
  tea: {
    name: "Red Raspberry Leaf",
    benefits: "Supports reproductive health and menstrual comfort",
    preparation: "Steep 1 tsp in hot water for 5-7 minutes"
  },
  crystal: {
    name: "Rose Quartz",
    meaning: "Self-love and emotional healing",
    placement: "Keep near your heart or on your nightstand"
  },
  tarot: {
    card: "The Empress",
    meaning: "Embracing your feminine power and creativity",
    guidance: "Trust your intuition and nurture your dreams today"
  },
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

export const getCurrentMoonPhase = () => {
  const today = new Date().toISOString().split('T')[0];
  return mockMoonPhases.find(phase => phase.date === today) || mockMoonPhases[0];
};

export const getWaterIntakeGoal = () => 2500; // ml per day
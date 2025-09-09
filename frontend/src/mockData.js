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

export const mockVeganRecipes = [
  {
    id: 1,
    name: "Moon Goddess Smoothie Bowl",
    category: "Breakfast",
    ingredients: ["1 frozen banana", "1/2 cup blueberries", "1/4 cup coconut milk", "1 tbsp chia seeds", "Fresh berries for topping"],
    instructions: "Blend frozen ingredients until thick. Top with fresh berries and chia seeds.",
    moon_phase: "Full Moon",
    benefits: "High in antioxidants and fertility-supporting nutrients"
  },
  {
    id: 2,
    name: "Womb Warming Golden Milk",
    category: "Drinks",
    ingredients: ["1 cup oat milk", "1/2 tsp turmeric", "1/4 tsp ginger", "Pinch of black pepper", "1 tsp maple syrup"],
    instructions: "Heat milk with spices, stir well and sweeten to taste.",
    moon_phase: "New Moon",
    benefits: "Anti-inflammatory, warming, and comforting"
  },
  {
    id: 3,
    name: "Fertility Goddess Salad",
    category: "Lunch",
    ingredients: ["Mixed greens", "Avocado", "Pumpkin seeds", "Pomegranate seeds", "Tahini dressing"],
    instructions: "Combine all ingredients and drizzle with tahini dressing.",
    moon_phase: "Waxing Moon",
    benefits: "Rich in healthy fats and fertility-supporting nutrients"
  }
];

export const getCurrentMoonPhase = () => {
  const today = new Date().toISOString().split('T')[0];
  return mockMoonPhases.find(phase => phase.date === today) || mockMoonPhases[0];
};

export const getWaterIntakeGoal = () => 2500; // ml per day
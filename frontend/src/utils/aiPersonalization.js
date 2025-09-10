// AI Personalization System for Lunar Sisters
// Automatically detects phases and aligns guidance

export const calculateCurrentPhase = (birthDate, lastPeriodDate) => {
  const birth = new Date(birthDate);
  const lastPeriod = new Date(lastPeriodDate);
  const today = new Date();
  
  // Calculate days since last period
  const daysSinceLastPeriod = Math.floor((today - lastPeriod) / (1000 * 60 * 60 * 24));
  
  // Calculate cycle day (assuming 28-day cycle)
  const cycleDay = (daysSinceLastPeriod % 28) + 1;
  
  // Determine phase based on cycle day
  let phase, phaseDay;
  if (cycleDay <= 5) {
    phase = 'Menstrual';
    phaseDay = cycleDay;
  } else if (cycleDay <= 13) {
    phase = 'Follicular';
    phaseDay = cycleDay - 5;
  } else if (cycleDay <= 16) {
    phase = 'Ovulatory';
    phaseDay = cycleDay - 13;
  } else {
    phase = 'Luteal';
    phaseDay = cycleDay - 16;
  }
  
  return {
    cycleDay,
    phase,
    phaseDay,
    nextPhase: getNextPhase(phase),
    daysUntilNextPhase: getDaysUntilNextPhase(cycleDay, phase)
  };
};

const getNextPhase = (currentPhase) => {
  const phases = ['Menstrual', 'Follicular', 'Ovulatory', 'Luteal'];
  const currentIndex = phases.indexOf(currentPhase);
  return phases[(currentIndex + 1) % phases.length];
};

const getDaysUntilNextPhase = (cycleDay, phase) => {
  const phaseLengths = {
    'Menstrual': 5,
    'Follicular': 8,
    'Ovulatory': 3,
    'Luteal': 12
  };
  
  const phaseStarts = {
    'Menstrual': 1,
    'Follicular': 6,
    'Ovulatory': 14,
    'Luteal': 17
  };
  
  const currentPhaseStart = phaseStarts[phase];
  const currentPhaseLength = phaseLengths[phase];
  const currentPhaseEnd = currentPhaseStart + currentPhaseLength - 1;
  
  return currentPhaseEnd - cycleDay + 1;
};

export const getPersonalizedTea = (phase, cycleDay, birthDate) => {
  const teas = {
    Menstrual: {
      name: "Red Raspberry Leaf & Rose Hips Sacred Blend",
      image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=300&fit=crop", // Actual red tea image
      benefits: {
        mental: "Enhances mental clarity during your cycle, reduces brain fog, and supports focused intention-setting",
        spiritual: "Opens your heart chakra to divine feminine wisdom. Rose hips connect you to the sacred rose",
        emotional: "Soothes emotional intensity during menstruation, promotes self-compassion",
        physical: "Strengthens uterine walls, eases menstrual cramps, provides essential vitamins",
        financial: "As you nurture your womb, you align with abundance consciousness"
      },
      wombConnection: "This blend is sacred womb medicine. Red raspberry leaf tones and strengthens the uterus while rose hips add divine love energy.",
      preparation: "Steep 1 tsp of each herb in hot water for 7-10 minutes while setting intentions for your womb healing."
    },
    Follicular: {
      name: "Nettle & Green Tea Vitality Boost",
      image: "https://images.unsplash.com/photo-1563822249366-d7b5ed632d90?w=400&h=300&fit=crop", // Green herbal tea
      benefits: {
        mental: "Boosts mental energy and focus as you emerge from your inner winter",
        spiritual: "Connects you to the growing energy of spring and new beginnings",
        emotional: "Lifts mood and brings optimism for new projects and goals",
        physical: "Rich in iron and nutrients to rebuild energy after menstruation",
        financial: "Supports manifestation energy as your creative power returns"
      },
      wombConnection: "As your womb prepares for ovulation, these herbs provide nutrients and energy for the creative cycle ahead.",
      preparation: "Steep 1 tsp nettle and 1/2 tsp green tea in hot water for 5 minutes. Add lemon for vitamin C."
    },
    Ovulatory: {
      name: "Rose Petal & Hibiscus Passion Elixir",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop", // Rose tea image
      benefits: {
        mental: "Enhances communication and creative expression during peak fertility",
        spiritual: "Opens heart chakra to love and connects you to your magnetic feminine power",
        emotional: "Amplifies feelings of love, sensuality, and emotional openness",
        physical: "Supports reproductive health and enhances natural fertility",
        financial: "Your magnetic energy attracts opportunities and abundance"
      },
      wombConnection: "During ovulation, your womb is at peak receptivity. Rose opens your heart while hibiscus enhances your natural magnetism.",
      preparation: "Steep dried rose petals and hibiscus flowers in hot water for 10 minutes. Sweeten with raw honey."
    },
    Luteal: {
      name: "Chamomile & Lavender Wisdom Tea",
      image: "https://images.unsplash.com/photo-1587080135078-a64fb6d37e5c?w=400&h=300&fit=crop", // Purple/calming tea
      benefits: {
        mental: "Calms mental chatter and enhances intuitive insights",
        spiritual: "Deepens connection to inner wisdom and psychic abilities",
        emotional: "Soothes PMS symptoms and promotes emotional balance",
        physical: "Reduces inflammation and supports nervous system",
        financial: "Brings clarity about financial decisions and investments"
      },
      wombConnection: "As your womb prepares for renewal, these herbs support the deep inner work of the luteal phase.",
      preparation: "Steep equal parts chamomile and lavender in hot water for 8 minutes. Perfect before meditation."
    }
  };
  
  return teas[phase];
};

export const getPersonalizedCrystal = (phase, cycleDay, birthDate) => {
  const crystals = {
    Menstrual: {
      name: "Red Jasper - Grounding Mother Stone",
      image: "https://images.unsplash.com/photo-1607796803041-0011fcacaa4a?w=400&h=300&fit=crop", // Red jasper crystal
      benefits: {
        mental: "Grounds scattered thoughts and brings focus during emotional intensity",
        spiritual: "Connects you to earth energy and ancestral feminine wisdom",
        emotional: "Provides stability and courage during vulnerable menstrual time",
        physical: "Supports circulation and eases menstrual cramping",
        financial: "Grounds you in practical financial decisions"
      },
      wombConnection: "Red jasper resonates with your menstrual blood, honoring the sacred life force flowing through you.",
      placement: "Place on lower belly during cramps or carry in left pocket near your womb."
    },
    Follicular: {
      name: "Green Aventurine - Growth & Opportunity",
      image: "https://images.unsplash.com/photo-1518398046578-8cca57782e17?w=400&h=300&fit=crop", // Green crystal
      benefits: {
        mental: "Enhances optimism and confidence for new projects",
        spiritual: "Opens you to new possibilities and spiritual growth",
        emotional: "Brings emotional healing and renewed enthusiasm",
        physical: "Supports healthy growth and vitality",
        financial: "Attracts new opportunities and financial growth"
      },
      wombConnection: "As your womb energy grows toward ovulation, green aventurine supports healthy expansion and new beginnings.",
      placement: "Wear as jewelry over heart chakra or meditate with it on your womb."
    },
    Ovulatory: {
      name: "Carnelian - Sacred Sexuality Stone", 
      image: "https://images.unsplash.com/photo-1518398046578-8cca57782e17?w=400&h=300&fit=crop", // Orange carnelian
      benefits: {
        mental: "Boosts confidence and creative expression",
        spiritual: "Activates sacral chakra and sexual/creative energy",
        emotional: "Enhances passion, courage, and emotional warmth",
        physical: "Supports reproductive health and sexual vitality",
        financial: "Attracts abundance through creative endeavors"
      },
      wombConnection: "Carnelian ignites your sacred sexuality and creative fire when your womb is most fertile and magnetic.",
      placement: "Wear over sacral chakra or place on lower belly during ovulation."
    },
    Luteal: {
      name: "Amethyst - Intuitive Wisdom",
      image: "https://images.unsplash.com/photo-1679395283817-39f56e249ea6?w=400&h=300&fit=crop", // Purple amethyst
      benefits: {
        mental: "Enhances intuition and psychic abilities",
        spiritual: "Connects you to higher wisdom and spiritual guidance",
        emotional: "Calms anxiety and promotes emotional balance",
        physical: "Supports nervous system and reduces inflammation",
        financial: "Brings clarity about financial and life decisions"
      },
      wombConnection: "During the wise woman phase, amethyst amplifies your intuitive connection to womb wisdom.",
      placement: "Place on third eye during meditation or wear as jewelry for daily support."
    }
  };
  
  return crystals[phase];
};

export const getPersonalizedTarot = (phase, cycleDay, birthDate) => {
  const cards = {
    Menstrual: {
      name: "Death (Transformation) - Sacred Release",
      image: "https://images.unsplash.com/photo-1601043346821-7c5ac45b84c6?w=400&h=300&fit=crop", // Death tarot card
      goldFoil: true,
      benefits: {
        mental: "Teaches you that endings are necessary for new beginnings",
        spiritual: "Connects you to the transformative power of release",
        emotional: "Helps you honor grief and emotional release during bleeding",
        physical: "Reminds you that your body is cycling through sacred death/rebirth",
        financial: "Release old financial patterns that no longer serve you"
      },
      wombConnection: "Your womb teaches the sacred lesson that all life comes from death. Honor this monthly transformation.",
      guidance: "This is your time of sacred release. Let go of what no longer serves you to make space for new growth."
    },
    Follicular: {
      name: "The Fool - New Beginnings",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop", // The Fool card
      goldFoil: true,
      benefits: {
        mental: "Encourages fresh perspective and beginner's mind",
        spiritual: "Opens you to new spiritual adventures and growth",
        emotional: "Brings childlike wonder and emotional freshness",
        physical: "Supports new health routines and physical adventures",
        financial: "Encourages wise risks and new financial opportunities"
      },
      wombConnection: "As your womb energy awakens, embrace the courage to begin new adventures and trust your inner guidance.",
      guidance: "Step boldly into new beginnings. Your womb energy supports brave new adventures."
    },
    Ovulatory: {
      name: "The Empress - Divine Creator",
      image: "https://images.unsplash.com/photo-1621504450181-5d356f61d307?w=400&h=300&fit=crop", // The Empress gold foil
      goldFoil: true,
      benefits: {
        mental: "Enhances creative thinking and nurturing wisdom",
        spiritual: "Connects you to Divine Mother energy and earth wisdom",
        emotional: "Amplifies love, sensuality, and emotional abundance",
        physical: "Supports fertility, creativity, and physical abundance",
        financial: "Attracts material abundance through creative expression"
      },
      wombConnection: "You ARE the Empress - the cosmic womb from which all creation flows. Own your creative power.",
      guidance: "You are in your full creative power. Birth your dreams into reality with confidence and grace."
    },
    Luteal: {
      name: "The High Priestess - Inner Wisdom",
      image: "https://images.unsplash.com/photo-1600429991827-5224817554f8?w=400&h=300&fit=crop", // High Priestess card
      goldFoil: true,
      benefits: {
        mental: "Enhances intuitive thinking and inner knowing",
        spiritual: "Deepens connection to psychic abilities and spiritual mysteries",
        emotional: "Promotes introspection and emotional wisdom",
        physical: "Supports listening to your body's deeper needs",
        financial: "Brings intuitive guidance about money and resources"
      },
      wombConnection: "Your womb holds ancient mysteries and wisdom. Trust the insights that arise during this introspective time.",
      guidance: "Look within for answers. Your womb wisdom knows what you need for your highest good."
    }
  };
  
  return cards[phase];
};

export const getCollectiveGuidance = () => {
  const today = new Date();
  const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24));
  
  // Rotate through different collective themes based on day of year
  const themes = [
    {
      theme: "Sacred Sisterhood",
      message: "Today the collective feminine is called to support and uplift each other",
      tea: "Community Blend - Rose + Chamomile for heart opening",
      crystal: "Rose Quartz for collective love and healing",
      tarot: "Three of Cups - Celebration and sisterhood"
    },
    {
      theme: "Divine Feminine Rising",
      message: "The divine feminine is awakening across the planet",
      tea: "Awakening Blend - White tea + Jasmine for clarity",
      crystal: "Clear Quartz for amplifying feminine energy",
      tarot: "The Star - Hope and divine guidance"
    },
    {
      theme: "Ancestral Healing",
      message: "Today we heal the wounds of our maternal lineage",
      tea: "Ancestral Blend - Mugwort + Sage for wisdom",
      crystal: "Moonstone for ancestral connection",
      tarot: "Queen of Pentacles - Ancestral abundance"
    }
  ];
  
  return themes[dayOfYear % themes.length];
};
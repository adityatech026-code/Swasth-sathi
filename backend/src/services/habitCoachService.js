/**
 * Habit Coach Service.
 * Detects lifestyle patterns (smoking, alcohol, excess sugar, sedentary routine, poor sleep)
 * and provides friendly, non-judgmental, culturally relevant Indian guidance.
 */

const HABIT_RULES = [
  {
    key: 'smoking',
    label: 'Tobacco / Smoking',
    patterns: ['smoke', 'smoking', 'cigarette', 'bidi', 'tobacco', 'vape', 'gutkha', 'sutta'],
    tip: 'Every smoke-free hour helps your lungs recover. Try replacing a chai-smoke break with roasted saunf, cardamom, or a 5-minute walk.',
    goal: 'Delay the first cigarette of the day by 30 minutes and track smoke-free streaks.'
  },
  {
    key: 'alcohol',
    label: 'Alcohol Consumption',
    patterns: ['alcohol', 'drink', 'drinking', 'beer', 'whisky', 'wine', 'daaru', 'sharab'],
    tip: 'Alternating each drink with a full glass of water or nimbu-soda helps reduce dehydration and sleep disruption.',
    goal: 'Aim for at least 4–5 alcohol-free days each week.'
  },
  {
    key: 'sugar',
    label: 'Excess Sugar / Refined Carbs',
    patterns: ['sugar', 'sweet', 'mithai', 'chai', 'cold drink', 'soda', 'dessert', 'meetha', 'chocolate'],
    tip: 'Swap sugary beverages for unsweetened nimbu pani, chaas (buttermilk), or infused water. Keep jaggery/dates in small portions.',
    goal: 'Keep added sugar under 5–6 teaspoons per day, including tea and coffee.'
  },
  {
    key: 'sedentary',
    label: 'Sedentary Routine',
    patterns: ['sitting', 'desk', 'no exercise', 'sedentary', 'lazy', 'walk', 'wfh', 'laptop', 'baith'],
    tip: 'A 10-minute "shatapavali" (gentle post-meal walk) after lunch and dinner significantly supports digestion and glucose balance.',
    goal: 'Reach 6,000–8,000 steps daily or 30 minutes of brisk walking.'
  },
  {
    key: 'sleep',
    label: 'Irregular / Poor Sleep',
    patterns: ['sleep', 'insomnia', 'late night', 'neend', 'tired', 'raat', 'scrolling', 'awake'],
    tip: 'Dim screens 45 minutes before bed, try warm haldi-doodh or chamomile tea, and keep a consistent wake-up time.',
    goal: 'Target 7–8 hours of restful sleep with a fixed bedtime.'
  }
];

export const INDIAN_WEEKLY_MEAL_PLAN = [
  {
    day: 'Mon',
    breakfast: 'Vegetable Poha with peanuts & lemon',
    lunch: '2 Phulkas, Moong Dal, Bhindi Sabzi, Cucumber Raita',
    dinner: 'Palak Khichdi with 1 tsp ghee & roasted papad'
  },
  {
    day: 'Tue',
    breakfast: '2 Idlis with sambar & coconut chutney',
    lunch: 'Brown/Hand-pounded Rice, Rajma, Kachumber Salad',
    dinner: 'Lauki (bottle gourd) soup + Besan Chilla'
  },
  {
    day: 'Wed',
    breakfast: 'Daliya (broken wheat) upma with peas & carrots',
    lunch: '2 Jowar Rotis, Chana Masala, Jeera Chaas',
    dinner: 'Grilled paneer/tofu stir-fry with sautéed veggies'
  },
  {
    day: 'Thu',
    breakfast: 'Moong Dal Chilla with mint chutney',
    lunch: '2 Phulkas, Masoor Dal, Methi Aloo, Salad',
    dinner: 'Vegetable Pulao with plain curd'
  },
  {
    day: 'Fri',
    breakfast: 'Oats porridge with soaked almonds & seasonal fruit',
    lunch: 'Rice, Sambhar, Poriyal (beans/carrot), Curd',
    dinner: '2 Phulkas, Tinda/Turai sabzi, light dal'
  },
  {
    day: 'Sat',
    breakfast: '2 Ragi Dosas with tomato chutney',
    lunch: '2 Phulkas, Kadhi Pakora (steamed/light), Jeera Rice',
    dinner: 'Clear vegetable soup + Sprouts chaat'
  },
  {
    day: 'Sun',
    breakfast: 'Stuffed Methi Paratha (light oil) with curd',
    lunch: 'Balanced home thali with seasonal greens & buttermilk',
    dinner: 'Early light khichdi + warm water before bed'
  }
];

export function analyzeHabits(text = '') {
  const lower = text.toLowerCase();
  const detected = HABIT_RULES.filter((rule) =>
    rule.patterns.some((p) => lower.includes(p))
  ).map(({ key, label, tip, goal }) => ({ key, label, tip, goal }));

  const motivationalMessage =
    detected.length > 0
      ? 'Small, steady changes beat extreme routines. Pick just one habit to focus on this week — you are already taking a positive step by checking in.'
      : 'Great job staying mindful of your daily routine! Keep focusing on hydration, balanced home-cooked meals, and regular movement.';

  return {
    detectedHabits: detected,
    motivationalMessage,
    hydrationGoalLitres: 2.5,
    sleepGoalHours: 7.5,
    activityGoalMinutes: 30,
    mealPlan: INDIAN_WEEKLY_MEAL_PLAN
  };
}

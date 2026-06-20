import type { Weather, WeatherEffect, BerryType, GrowthStage, Personality } from '@/types/game'

export const ATTR_MIN = 0
export const ATTR_MAX = 100
export const DEATH_THRESHOLD = 10

export const STAGE_DURATION: Record<Exclude<GrowthStage, 'adult'>, number> = {
  egg: 1,
  chick: 2,
  juvenile: 2,
  subadult: 1,
}

export const STAGE_NAMES: Record<GrowthStage, string> = {
  egg: '🥚 蛋',
  chick: '🐣 雏鸟',
  juvenile: '🐥 幼鸟',
  subadult: '🦜 亚成鸟',
  adult: '🐦 成鸟',
}

export const STAGE_EMOJI: Record<GrowthStage, string> = {
  egg: '🥚',
  chick: '🐣',
  juvenile: '🐥',
  subadult: '🦜',
  adult: '🐦',
}

export const FOOD_NEED_MULTIPLIER: Record<Exclude<GrowthStage, 'egg'>, number> = {
  chick: 1.5,
  juvenile: 1.2,
  subadult: 1.0,
  adult: 0.8,
}

export const HUNGER_DECAY_RATE = 1.5
export const FEAR_DECAY_RATE = 0.8
export const HEALTH_RECOVERY_RATE = 0.5

export const BERRY_SPAWN_INTERVAL = 4000
export const BERRY_MAX_COUNT = 8
export const BERRY_LIFETIME = 20000

export const BERRY_VALUES: Record<BerryType, number> = {
  red: 10,
  blue: 15,
  golden: 25,
}

export const BERRY_COLORS: Record<BerryType, string> = {
  red: '#C41E3A',
  blue: '#4169E1',
  golden: '#FFD700',
}

export const BERRY_EMOJI: Record<BerryType, string> = {
  red: '🍒',
  blue: '🫐',
  golden: '✨',
}

export const WEATHER_CHANGE_INTERVAL = 25000

export const WEATHER_EFFECTS: Record<Weather, WeatherEffect> = {
  sunny: { hungerMod: 1.0, fearMod: 0.8, healthMod: 1.0 },
  rainy: { hungerMod: 1.3, fearMod: 1.5, healthMod: 0.9, awayChance: 0.08 },
  snowy: { hungerMod: 1.5, fearMod: 1.2, healthMod: 0.7, sickChance: 0.12 },
  stormy: { hungerMod: 1.2, fearMod: 2.0, healthMod: 0.6, awayChance: 0.2, sickChance: 0.18 },
}

export const WEATHER_NAMES: Record<Weather, string> = {
  sunny: '☀️ 晴天',
  rainy: '🌧️ 雨天',
  snowy: '❄️ 雪天',
  stormy: '🌪️ 暴风',
}

export const WEATHER_COLORS: Record<Weather, string> = {
  sunny: 'from-amber-300/30 to-yellow-200/20',
  rainy: 'from-blue-400/40 to-gray-500/30',
  snowy: 'from-blue-100/40 to-white/30',
  stormy: 'from-gray-600/50 to-purple-800/40',
}

export const PERSONALITY_NAMES: Record<Personality, string> = {
  bold: '勇敢大胆',
  shy: '胆小害羞',
  gentle: '温柔恬静',
  curious: '好奇活泼',
  stubborn: '倔强独立',
}

export const PERSONALITY_EMOJI: Record<Personality, string> = {
  bold: '💪',
  shy: '🥺',
  gentle: '🌸',
  curious: '🌟',
  stubborn: '😤',
}

export const DAY_DURATION = 60000
export const INITIAL_FOOD = 30
export const MIN_EGGS = 2
export const MAX_EGGS = 4
export const MAX_BREEDING_ROUNDS = 2

export const BIRD_NAMES = [
  '毛毛', '豆豆', '啾啾', '喳喳', '花花', '点点', '果果', '泡泡',
  '糖糖', '圆圆', '小米', '小麦', '云朵', '星星', '月亮', '太阳',
  '小橘', '小蓝', '小绿', '小红', '阿黄', '阿白', '阿黑', '阿灰',
]

export const WEEKLY_GOALS = [
  {
    id: 'day1-collect',
    day: 1,
    type: 'collect',
    title: '浆果收集家',
    description: '收集8颗浆果',
    target: 8,
    reward: { type: 'food' as const, amount: 20, label: '食物 +20', icon: '🍒' },
    icon: '🧺',
  },
  {
    id: 'day2-hatch',
    day: 2,
    type: 'hatch',
    title: '孵化小能手',
    description: '成功孵化2只小鸟',
    target: 2,
    reward: { type: 'food' as const, amount: 25, label: '食物 +25', icon: '🍒' },
    icon: '🥚',
  },
  {
    id: 'day3-feed',
    day: 3,
    type: 'feed',
    title: '喂养达人',
    description: '喂食15次',
    target: 15,
    reward: { type: 'score' as const, amount: 10, label: '得分 +10', icon: '⭐' },
    icon: '🍽️',
  },
  {
    id: 'day4-health',
    day: 4,
    type: 'health',
    title: '健康守护者',
    description: '所有存活小鸟健康度保持在60以上',
    target: 1,
    reward: { type: 'badge' as const, amount: 1, label: '健康徽章', icon: '🏅' },
    icon: '💚',
  },
  {
    id: 'day5-breed',
    day: 5,
    type: 'breed',
    title: '繁衍使者',
    description: '成功繁殖1窝新蛋',
    target: 1,
    reward: { type: 'score' as const, amount: 15, label: '得分 +15', icon: '⭐' },
    icon: '💝',
  },
  {
    id: 'day6-survive',
    day: 6,
    type: 'survive',
    title: '生命奇迹',
    description: '当天没有小鸟离世',
    target: 1,
    reward: { type: 'badge' as const, amount: 1, label: '生命徽章', icon: '🏅' },
    icon: '🌿',
  },
  {
    id: 'day7-adult',
    day: 7,
    type: 'hatch',
    title: '圆满一周庆典',
    description: '拥有3只成年鸟',
    target: 3,
    reward: { type: 'score' as const, amount: 20, label: '得分 +20', icon: '⭐' },
    icon: '🎊',
  },
]

export const WEEK_DAY_NAMES = ['周一', '周二', '周三', '周四', '周五', '周六', '周日']

export const WEEKLY_GOAL_COMPLETION_BONUS = 5


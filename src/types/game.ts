export type GrowthStage = 'egg' | 'chick' | 'juvenile' | 'subadult' | 'adult'

export type Weather = 'sunny' | 'rainy' | 'snowy' | 'stormy'

export type Personality = 'bold' | 'shy' | 'gentle' | 'curious' | 'stubborn'

export type BerryType = 'red' | 'blue' | 'golden'

export type GamePhase = 'start' | 'playing' | 'breeding' | 'ended'

export interface Bird {
  id: string
  name: string
  stage: GrowthStage
  stageProgress: number
  hunger: number
  fear: number
  health: number
  personality: Personality
  hatchDuration: number
  hatchTimeLeft: number
  isAway: boolean
  isSick: boolean
  isDead: boolean
  feedingCount: number
  lastFedAt: number
  awayUntil?: number
  sickUntil?: number
  justHatched?: boolean
  justGrew?: boolean
  justFed?: boolean
}

export interface Berry {
  id: string
  x: number
  y: number
  value: number
  type: BerryType
  spawnedAt: number
}

export type GoalType = 'hatch' | 'survive' | 'feed' | 'collect' | 'breed' | 'health'

export interface DailyGoal {
  id: string
  day: number
  type: GoalType
  title: string
  description: string
  target: number
  reward: GoalReward
  icon: string
}

export interface GoalReward {
  type: 'food' | 'score' | 'badge'
  amount: number
  label: string
  icon: string
}

export interface DailyGoalProgress {
  goalId: string
  current: number
  completed: boolean
  claimed: boolean
}

export interface WeeklyGoalsState {
  goals: DailyGoal[]
  progress: Record<string, DailyGoalProgress>
  completedDays: number[]
  totalRewards: {
    food: number
    score: number
    badges: string[]
  }
}

export interface GameScore {
  totalScore: number
  survivalRate: number
  avgHealth: number
  breedingBonus: number
  personalityBonus: number
  stars: number
  rank: string
  weeklyGoalBonus?: number
  weeklyCompletedDays?: number
}

export interface WeatherEffect {
  hungerMod: number
  fearMod: number
  healthMod: number
  awayChance?: number
  sickChance?: number
}

export interface GameState {
  phase: GamePhase
  day: number
  dayProgress: number
  currentWeather: Weather
  nextWeatherChangeAt: number
  foodStock: number
  birds: Bird[]
  berries: Berry[]
  totalHatched: number
  totalDied: number
  breedingCount: number
  maxBreedingRounds: number
  eventLog: { id: string; message: string; type: string; timestamp: number }[]
  score?: GameScore
  selectedBirdId?: string
  weeklyGoals?: WeeklyGoalsState
  showDailyReward?: DailyGoal | null
}


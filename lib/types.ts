export type Language = 'en' | 'hi'
export type Mode = 'recipe' | 'wellness'

export interface ConversationAnswer {
  step: number
  question: string
  answer: string
  timestamp: number
}

export interface RecipeAnswers {
  dietary_preference?: string
  cuisine_type?: string
  cooking_time?: string
  equipment?: string
  dietary_restrictions?: string
  allergies?: string
  ingredient_preference?: string
  spice_level?: string
  protein_preference?: string
  vegetables?: string
  grains?: string
  occasion?: string
  servings?: string
}

export interface WellnessAnswers {
  body_type?: string
  imbalance?: string
  health_goal?: string
  season?: string
  preference?: string
}

export interface RecipeResult {
  name: string
  servings: number
  prepTime: number
  cookTime: number
  ingredients: Array<{
    item: string
    amount: string
    unit: string
  }>
  steps: string[]
  nutritionInfo?: string
  tips?: string[]
}

export interface WellnessResult {
  recommendation: string
  practices: string[]
  diet_guidance: string
  herbs_spices: string[]
  daily_routine: string
}

export interface ConversationState {
  language: Language
  mode: Mode
  currentStep: number
  answers: RecipeAnswers | WellnessAnswers
  isListening: boolean
  isSpeaking: boolean
  error?: string
  result?: RecipeResult | WellnessResult
}

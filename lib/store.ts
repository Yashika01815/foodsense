import { create } from 'zustand'
import { Language, Mode, ConversationState, RecipeAnswers, WellnessAnswers, RecipeResult, WellnessResult } from './types'

interface ConversationStore {
  // State
  language: Language
  mode: Mode | null
  currentStep: number
  answers: RecipeAnswers | WellnessAnswers
  isListening: boolean
  isSpeaking: boolean
  error?: string
  result?: RecipeResult | WellnessResult

  // Actions
  setLanguage: (language: Language) => void
  setMode: (mode: Mode) => void
  setCurrentStep: (step: number) => void
  setAnswer: (step: number, answer: string) => void
  setIsListening: (isListening: boolean) => void
  setIsSpeaking: (isSpeaking: boolean) => void
  setError: (error?: string) => void
  setResult: (result?: RecipeResult | WellnessResult) => void
  reset: () => void
}

const initialAnswers: RecipeAnswers = {}

export const useConversationStore = create<ConversationStore>((set) => ({
  language: 'en',
  mode: null,
  currentStep: 0,
  answers: initialAnswers,
  isListening: false,
  isSpeaking: false,
  error: undefined,
  result: undefined,

  setLanguage: (language) => set({ language }),
  
  setMode: (mode) => set({ 
    mode,
    currentStep: 1,
    answers: mode === 'recipe' ? {} : {},
  }),

  setCurrentStep: (step) => set({ currentStep: step }),

  setAnswer: (step, answer) => set((state) => ({
    answers: {
      ...state.answers,
      [step]: answer,
    },
  })),

  setIsListening: (isListening) => set({ isListening }),

  setIsSpeaking: (isSpeaking) => set({ isSpeaking }),

  setError: (error) => set({ error }),

  setResult: (result) => set({ result }),

  reset: () => set({
    mode: null,
    currentStep: 0,
    answers: initialAnswers,
    isListening: false,
    isSpeaking: false,
    error: undefined,
    result: undefined,
  }),
}))

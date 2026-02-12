import { Language, Mode, RecipeAnswers, WellnessAnswers } from './types'
import { getFlow } from './conversation-flows'

export interface ConversationStep {
  step: number
  question: string
  placeholder: string
  helpText?: string
}

export function getConversationStep(mode: Mode, language: Language, stepNumber: number): ConversationStep | null {
  const flow = getFlow(mode, language)
  return flow.steps.find((s) => s.step === stepNumber) || null
}

export function getTotalSteps(mode: Mode): number {
  return mode === 'recipe' ? 13 : 5
}

export function formatAnswersForAPI(
  mode: Mode,
  answers: RecipeAnswers | WellnessAnswers
): Record<number, string> {
  const formatted: Record<number, string> = {}
  for (let i = 1; i <= getTotalSteps(mode); i++) {
    formatted[i] = (answers[i as keyof typeof answers] as string) || 'Not specified'
  }
  return formatted
}

export function validateAnswer(answer: string): boolean {
  return answer.trim().length > 0
}

export function buildConversationSummary(mode: Mode, language: Language, answers: RecipeAnswers | WellnessAnswers): string {
  const flow = getFlow(mode, language)
  let summary = `${flow.title}\n\n`

  flow.steps.forEach((step) => {
    const answer = answers[step.step as keyof typeof answers] as string || 'Not specified'
    summary += `${step.question}\n${answer}\n\n`
  })

  return summary
}

export function isConversationComplete(mode: Mode, answers: RecipeAnswers | WellnessAnswers): boolean {
  const totalSteps = getTotalSteps(mode)
  for (let i = 1; i <= totalSteps; i++) {
    const answer = answers[i as keyof typeof answers]
    if (!answer || answer === '') {
      return false
    }
  }
  return true
}

export function getConversationProgress(mode: Mode, currentStep: number): number {
  const total = getTotalSteps(mode)
  return Math.min((currentStep / total) * 100, 100)
}

// Speech-friendly versions of questions
export const speechFriendlyQuestions: Record<Language, Record<string, string>> = {
  en: {
    'dietary_preference': 'Tell me your dietary preference',
    'cuisine_type': 'What cuisine would you like?',
    'cooking_time': 'How much time do you have?',
    'equipment': 'What equipment is available?',
    'restrictions': 'Any dietary restrictions?',
    'ingredients': 'What ingredients do you prefer?',
    'spice_level': 'How spicy do you like it?',
    'protein': 'What is your protein preference?',
    'vegetables': 'Any favorite vegetables?',
    'grain': 'What grain or base do you prefer?',
    'occasion': 'What is the occasion?',
    'servings': 'How many servings?',
    'special': 'Any special requests?',
  },
  hi: {
    'dietary_preference': 'अपनी आहार वरीयता बताएं',
    'cuisine_type': 'आप कौन सा खाना चाहते हैं?',
    'cooking_time': 'आपके पास कितना समय है?',
    'equipment': 'कौन से बर्तन उपलब्ध हैं?',
    'restrictions': 'कोई प्रतिबंध है?',
    'ingredients': 'आप कौन सी सामग्री पसंद करते हैं?',
    'spice_level': 'आपको कितना मसाला पसंद है?',
    'protein': 'आप कौन सा प्रोटीन पसंद करते हैं?',
    'vegetables': 'कोई पसंदीदा सब्जियां?',
    'grain': 'आप कौन सा अनाज पसंद करते हैं?',
    'occasion': 'यह किस अवसर के लिए है?',
    'servings': 'कितने सर्विंग चाहिए?',
    'special': 'कोई विशेष अनुरोध है?',
  },
}

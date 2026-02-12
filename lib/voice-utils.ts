// Voice Recognition and Speech Synthesis utilities

export type Language = 'en' | 'hi'

export interface VoiceConfig {
  language: Language
  rate: number
  pitch: number
  volume: number
}

const defaultConfig: VoiceConfig = {
  language: 'en',
  rate: 1,
  pitch: 1,
  volume: 1,
}

let recognitionInstance: SpeechRecognition | null = null
let synthesisInstance: SpeechSynthesis | null = null

export function getRecognition(): SpeechRecognition | null {
  if (typeof window === 'undefined') return null
  if (!recognitionInstance) {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
    if (SpeechRecognition) {
      recognitionInstance = new SpeechRecognition()
    }
  }
  return recognitionInstance
}

export function getSynthesis(): SpeechSynthesis | null {
  if (typeof window === 'undefined') return null
  if (!synthesisInstance) {
    synthesisInstance = window.speechSynthesis
  }
  return synthesisInstance
}

export async function startListening(language: Language = 'en'): Promise<string> {
  return new Promise((resolve, reject) => {
    const recognition = getRecognition()
    if (!recognition) {
      reject(new Error('Speech Recognition not supported'))
      return
    }

    recognition.lang = language === 'hi' ? 'hi-IN' : 'en-US'
    recognition.continuous = false
    recognition.interimResults = true

    let transcript = ''

    recognition.onstart = () => {
      console.log('[v0] Speech recognition started')
    }

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      transcript = ''
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcriptSegment = event.results[i][0].transcript
        transcript += transcriptSegment
      }
    }

    recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
      console.error('[v0] Speech recognition error:', event.error)
      reject(new Error(`Speech recognition error: ${event.error}`))
    }

    recognition.onend = () => {
      console.log('[v0] Speech recognition ended:', transcript)
      resolve(transcript)
    }

    recognition.start()
  })
}

export async function speak(text: string, config: Partial<VoiceConfig> = {}): Promise<void> {
  return new Promise((resolve, reject) => {
    const synthesis = getSynthesis()
    if (!synthesis) {
      reject(new Error('Speech Synthesis not supported'))
      return
    }

    const finalConfig = { ...defaultConfig, ...config }
    const utterance = new SpeechSynthesisUtterance(text)

    utterance.lang = finalConfig.language === 'hi' ? 'hi-IN' : 'en-US'
    utterance.rate = finalConfig.rate
    utterance.pitch = finalConfig.pitch
    utterance.volume = finalConfig.volume

    utterance.onend = () => {
      console.log('[v0] Speech synthesis completed')
      resolve()
    }

    utterance.onerror = (event: any) => {
      console.error('[v0] Speech synthesis error:', event.error)
      reject(new Error(`Speech synthesis error: ${event.error}`))
    }

    // Cancel any ongoing speech
    synthesis.cancel()
    synthesis.speak(utterance)
  })
}

export function stopListening(): void {
  const recognition = getRecognition()
  if (recognition) {
    recognition.abort()
  }
}

export function stopSpeaking(): void {
  const synthesis = getSynthesis()
  if (synthesis) {
    synthesis.cancel()
  }
}

export function isSpeechRecognitionSupported(): boolean {
  return typeof window !== 'undefined' && !!(
    (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
  )
}

export function isSpeechSynthesisSupported(): boolean {
  return typeof window !== 'undefined' && !!window.speechSynthesis
}

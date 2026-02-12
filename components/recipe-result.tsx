'use client'

import { Clock, Users, Volume2 } from 'lucide-react'
import { RecipeResult as RecipeResultType } from '@/lib/types'

interface RecipeResultProps {
  recipe: RecipeResultType
  onSpeak: (text: string) => void
  isSpeaking: boolean
}

export default function RecipeResult({ recipe, onSpeak, isSpeaking }: RecipeResultProps) {
  return (
    <div className="space-y-6">
      {/* Recipe Header */}
      <div className="glass-effect rounded-3xl p-8 space-y-4">
        <h2 className="text-4xl font-bold text-foreground text-balance">{recipe.name}</h2>

        {/* Recipe Info */}
        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-accent" />
            <div>
              <p className="text-sm text-muted-foreground">Servings</p>
              <p className="font-semibold text-foreground">{recipe.servings}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-accent" />
            <div>
              <p className="text-sm text-muted-foreground">Prep Time</p>
              <p className="font-semibold text-foreground">{recipe.prepTime} min</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-accent" />
            <div>
              <p className="text-sm text-muted-foreground">Cook Time</p>
              <p className="font-semibold text-foreground">{recipe.cookTime} min</p>
            </div>
          </div>
        </div>
      </div>

      {/* Ingredients */}
      <div className="glass-effect rounded-2xl p-8 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-bold text-foreground">Ingredients</h3>
          <button
            onClick={() => onSpeak(recipe.ingredients.map(i => `${i.amount} ${i.unit} ${i.item}`).join(', '))}
            disabled={isSpeaking}
            className="p-2 hover:bg-secondary rounded-lg disabled:opacity-50 transition-colors"
            aria-label="Speak ingredients"
          >
            <Volume2 className="w-5 h-5" />
          </button>
        </div>

        <ul className="space-y-2">
          {recipe.ingredients.map((ingredient, index) => (
            <li key={index} className="flex items-center gap-3 text-foreground">
              <span className="w-2 h-2 rounded-full bg-accent" />
              <span>
                {ingredient.amount} {ingredient.unit} {ingredient.item}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Instructions */}
      <div className="glass-effect rounded-2xl p-8 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-bold text-foreground">Instructions</h3>
          <button
            onClick={() => onSpeak(recipe.steps.join('. '))}
            disabled={isSpeaking}
            className="p-2 hover:bg-secondary rounded-lg disabled:opacity-50 transition-colors"
            aria-label="Speak instructions"
          >
            <Volume2 className="w-5 h-5" />
          </button>
        </div>

        <ol className="space-y-3">
          {recipe.steps.map((step, index) => (
            <li key={index} className="flex gap-4">
              <span className="flex-shrink-0 w-8 h-8 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold text-sm">
                {index + 1}
              </span>
              <span className="text-foreground pt-1">{step}</span>
            </li>
          ))}
        </ol>
      </div>

      {/* Nutrition & Tips */}
      {(recipe.nutritionInfo || recipe.tips) && (
        <div className="grid md:grid-cols-2 gap-6">
          {recipe.nutritionInfo && (
            <div className="glass-effect rounded-2xl p-6 space-y-3">
              <h4 className="font-bold text-foreground">Nutrition Info</h4>
              <p className="text-muted-foreground text-sm">{recipe.nutritionInfo}</p>
            </div>
          )}

          {recipe.tips && recipe.tips.length > 0 && (
            <div className="glass-effect rounded-2xl p-6 space-y-3">
              <h4 className="font-bold text-foreground">Chef's Tips</h4>
              <ul className="space-y-2 text-sm">
                {recipe.tips.map((tip, index) => (
                  <li key={index} className="flex gap-2 text-muted-foreground">
                    <span>💡</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

# FoodSense AI

A voice-enabled, AI-powered culinary and wellness companion that generates personalized recipes and Ayurvedic wellness guidance through interactive conversations.

## Features

- **Voice-Guided Conversations**: Speak naturally with hands-free AI interactions
- **13-Question Recipe Generator**: Personalized recipes based on your preferences, dietary restrictions, equipment, and time constraints
- **5-Step Ayurvedic Wellness Guide**: Constitution-based wellness recommendations aligned with your health goals
- **Bilingual Support**: Complete English and Hindi language support with voice synthesis and recognition
- **Full-Screen Cooking Mode**: Step-by-step voice-guided cooking instructions with hands-free navigation
- **AI-Powered Generation**: Groq LLM integration for fast, intelligent recipe and wellness recommendations
- **Responsive Design**: Premium glassmorphism UI optimized for mobile and desktop

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom design tokens
- **AI/ML**: 
  - Vercel AI SDK 6 for LLM integration
  - Groq API for fast inference
  - Foodscope API for real recipe database (RecipeDB + FlavorDB)
- **State Management**: Zustand for conversation state
- **Speech APIs**: Web Speech API for voice recognition and synthesis
- **UI Components**: Shadcn/ui with Radix UI primitives

## Getting Started

### Prerequisites

- Node.js 18+ and pnpm
- **Groq API key** (free at [console.groq.com](https://console.groq.com)) - **Required**
- **Foodscope API key** (optional but recommended for real recipe database)

### Installation

1. Clone or install this project
2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Add your environment variables to a `.env.local` file:
   ```bash
   # Required: Groq API for recipe/wellness generation
   GROQ_API_KEY=your_groq_api_key_here
   
   # Optional: Foodscope API for real recipe database (RecipeDB + FlavorDB)
   # If omitted, app will use AI-only generation
   FOODSCOPE_API_KEY=your_foodscope_api_key_here
   ```

4. Run the development server:
   ```bash
   pnpm dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

### Recipe Generation Strategy

**With Foodscope API Key:**
- App searches Foodscope RecipeDB for matching recipes
- Returns real, tested recipes from the database
- Falls back to AI generation if no matches found

**Without Foodscope API Key:**
- App generates recipes using Groq LLM
- Still produces high-quality, personalized recipes
- No need for additional API credentials

## Project Structure

```
/app
  /conversation/[mode] - Q&A conversation flow
  /results/[mode]      - Results display pages
  /cooking/[mode]      - Full-screen cooking mode
  /api/generate        - AI generation endpoint
  page.tsx            - Homepage with language/mode selection

/components
  language-selector.tsx - Language choice UI
  mode-selector.tsx     - Recipe vs Wellness mode choice
  conversation-flow.tsx - Q&A interaction handler
  recipe-result.tsx     - Recipe display component
  wellness-result.tsx   - Wellness guidance display

/lib
  voice-utils.ts           - Speech recognition/synthesis utilities
  conversation-flows.ts    - Q&A questions in EN/HI
  store.ts                - Zustand state management
  types.ts                - TypeScript interfaces
  foodscope-api.ts        - Foodscope RecipeDB & FlavorDB integration
  conversation-helpers.ts - Helper functions for Q&A flows
```

## Usage

### Recipe Generator Flow

1. Select English or Hindi language
2. Choose "Recipe Generator" mode
3. Answer 13 personalized questions about your preferences
4. Receive a complete recipe with ingredients, instructions, and tips
5. Enter full-screen Cooking Mode for voice-guided steps

### Wellness Generator Flow

1. Select English or Hindi language
2. Choose "Ayurvedic Wellness" mode
3. Answer 5 questions about your constitution and goals
4. Receive personalized Ayurvedic wellness recommendations
5. Get diet guidance, daily routines, and beneficial herbs

## Voice Features

- **Speech Recognition**: Say your answers instead of typing (Chrome/Safari)
- **Text-to-Speech**: AI reads questions and can repeat steps
- **Voice Controls**: "Next" command in cooking mode to advance steps
- **Hands-Free Navigation**: Fully voice-controlled workflow

## Bilingual Support

Complete support for:
- **English**: Full US English voice and text
- **Hindi**: Full Hindi language support (हिन्दी)

Switch languages anytime during your conversation.

## Groq API Integration

FoodSense uses Groq's fast inference API to generate:
- Context-aware recipes matching user preferences
- Authentic Ayurvedic wellness recommendations
- Practical cooking instructions
- Personalized health guidance

Model: `mixtral-8x7b-32768` (Free tier available)

## Design System

### Color Palette (Premium Food Theme)
- **Primary**: Orange (#FF7A3B) - Warmth and cooking energy
- **Background**: Cream (#FAEEF7) - Appetite-friendly
- **Accent**: Orange accents throughout
- **Glass Effect**: Glassmorphism for modern UI

### Typography
- Sans-serif: Geist (headings & body)
- Responsive sizes: 14px to 64px

### Components
- Rounded corners (12px+) for modern feel
- Glass-effect cards with backdrop blur
- Smooth transitions and animations
- Mobile-first responsive design

## Accessibility

- Semantic HTML structure
- ARIA labels for all interactive elements
- Screen reader support with sr-only text
- Keyboard navigation support
- Voice control as alternative to typing
- High contrast ratios throughout

## Browser Support

- Chrome/Edge 90+
- Safari 14+
- Firefox 88+

**Note**: Speech Recognition and Synthesis work best on Chrome and Safari

## Future Enhancements

- Recipe saving and favorites
- Diet-specific meal plans
- Ingredient substitution suggestions
- Nutrition tracking
- Cooking tips from expert chefs
- Integration with recipe databases
- Offline mode support
- Mobile app version

## Troubleshooting

### Voice Recognition Not Working
- Check browser permissions (allow microphone)
- Use Chrome or Safari for best results
- Ensure microphone is functioning

### Speech Synthesis Not Playing
- Check system volume settings
- Ensure browser hasn't muted audio
- Try refreshing the page

### Groq API Errors
- Verify `GROQ_API_KEY` is set correctly
- Check API key has active usage quota
- Ensure network connection is stable

## Performance Tips

- Voice recognition is processed locally (no server latency)
- Recipes are generated on-demand (~2-3 seconds)
- Full-screen cooking mode optimized for mobile screens
- Cached questions prevent re-rendering

## License

MIT

## Support

For issues or feature requests, please contact support or open an issue in the project repository.

---

**Built with ❤️ using Next.js, AI SDK, and Groq**

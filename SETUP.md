# FoodSense AI - Quick Setup Guide

## 1. Get Your API Keys

### Groq API Key (Required)
1. Visit [console.groq.com](https://console.groq.com)
2. Sign up for a free account
3. Navigate to API Keys section
4. Create a new API key
5. Copy the key

### Foodscope API Key (Optional but Recommended)
1. Visit [foodscope.ai](https://foodscope.ai) or contact their API team
2. Sign up for API access
3. Get your API key from the developer dashboard
4. **Note**: Without Foodscope key, the app will use AI-only generation

## 2. Configure Environment Variables

Create a `.env.local` file in the project root:

```
# Required for recipe/wellness generation
GROQ_API_KEY=your_groq_api_key_here

# Optional: For accessing real recipe database & flavor pairings
# Leave blank to use AI-only generation
FOODSCOPE_API_KEY=your_foodscope_api_key_here
```

**How it works**:
- **With Foodscope Key**: Real recipes from RecipeDB + FlavorDB (ingredient pairings)
- **Without Foodscope Key**: AI-generated recipes using Groq (still high quality)

## 3. Install & Run

```bash
# Install dependencies (using pnpm - recommended for this project)
pnpm install

# Run development server
pnpm dev

# Navigate to http://localhost:3000
```

## 4. Test the App

1. **Homepage** - You'll see the FoodSense AI welcome screen
2. **Language Selection** - Choose English or Hindi
3. **Mode Selection** - Pick between Recipe Generator or Ayurvedic Wellness
4. **Q&A Flow** - Answer questions using voice or text
5. **Results** - See your personalized recipe or wellness plan
6. **Cooking Mode** (Recipe only) - Full-screen step-by-step guide

## Browser Requirements

### For Full Experience (Voice Support)
- **Chrome 90+** (Recommended) - Best speech recognition
- **Safari 14+** - Good voice support
- **Edge 90+** - Chromium-based, good support

### Microphone Setup
1. Allow microphone access when prompted
2. Ensure mic is connected and working
3. Test with the "Speak" button

## Troubleshooting

### "GROQ_API_KEY is not set"
- Check `.env.local` file exists
- Verify key is copied correctly (no extra spaces)
- Restart dev server after adding env var

### Recipes Not Showing
**With Foodscope Key:**
- Verify key is valid at foodscope.com dashboard
- Check API quota/rate limits
- Try simpler search criteria
- Fall back to AI generation if API is down

**Without Foodscope Key:**
- AI generation should work automatically
- If still failing, check Groq API key and rate limits

### "No recipes found"
- This means either Foodscope API returned no matches OR no API key was configured
- App will automatically fall back to AI-generated recipes
- Results should still appear within 5-10 seconds

### Voice Features Not Working
- Check browser compatibility (Chrome/Safari best)
- Grant microphone permissions
- Clear browser cache and refresh
- Try in a new private/incognito window

### Groq API Errors
- Verify API key is active at console.groq.com
- Check you haven't exceeded rate limits
- Ensure stable internet connection

## Key Features to Try

1. **Voice Input**: Click "Speak" button and talk your answers
2. **Bilingual**: Switch between English/Hindi mid-conversation
3. **Cooking Mode**: Full-screen recipe guide with voice controls
4. **Progressive Disclosure**: Questions adapt based on your answers

## Project Features

✅ Voice recognition in English & Hindi
✅ AI-powered recipe generation
✅ Ayurvedic wellness recommendations
✅ Full-screen cooking mode
✅ Mobile responsive design
✅ Premium glassmorphism UI
✅ Hands-free interaction
✅ Text-to-speech support

## Development Tips

- **State Management**: Uses Zustand (see `/lib/store.ts`)
- **Voice Utilities**: Check `/lib/voice-utils.ts` for speech APIs
- **API Route**: `/app/api/generate/route.ts` handles Groq inference
- **Components**: Modular component structure in `/components`

## Next Steps

After setup works:
1. Customize questions in `/lib/conversation-flows.ts`
2. Modify prompts in `/app/api/generate/route.ts`
3. Adjust colors in `/app/globals.css` (design tokens)
4. Add more Ayurvedic constitution types
5. Implement recipe favorites/saving

## Deployment

Ready to deploy? Use Vercel:

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Add `GROQ_API_KEY` to Vercel project settings → Environment Variables.

---

**Need help?** Check README.md for detailed documentation.

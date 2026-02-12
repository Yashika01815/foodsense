import { getRecipes } from "@/lib/foodscope-api"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { mode, answers, language } = body

    if (!mode || !answers) {
      return Response.json({ error: "Missing required fields" }, { status: 400 })
    }

    if (mode === "recipe") {
      return await handleHybridRecipe(answers, language)
    }

    if (mode === "wellness") {
      return await handleHybridWellness(answers, language)
    }

    return Response.json({ error: "Invalid mode" }, { status: 400 })
  } catch (error) {
    console.error("Server error:", error)
    return Response.json({ error: "Internal server error" }, { status: 500 })
  }
}

/* ===============================
   HYBRID RECIPE MODE
================================ */

async function handleHybridRecipe(
  answers: Record<number, string>,
  language: string
) {
  try {
    const dbRecipes = await getRecipes(1, 15)

    if (!dbRecipes.length) {
      return Response.json({ error: "No DB recipes found" }, { status: 404 })
    }

    const prompt = buildHybridPrompt(dbRecipes, answers, language)

    const groqResponse = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        },
        body: JSON.stringify({
          model: "llama-3.1-8b-instant",
          messages: [{ role: "user", content: prompt }],
          temperature: 0.3,
        }),
      }
    )

    const data = await groqResponse.json()
    const text = data.choices?.[0]?.message?.content

    let parsed
try {
  parsed = JSON.parse(text)
} catch (e) {
  console.error("Groq JSON parse failed:", text)
  return Response.json({ error: "Invalid AI JSON" }, { status: 500 })
}


    return Response.json({
      source: "hybrid",
      recipes: parsed.recipes,
    })
  } catch (error) {
    console.error("Hybrid recipe error:", error)
    return Response.json({ error: "Hybrid failed" }, { status: 500 })
  }
}

/* ===============================
   HYBRID WELLNESS MODE
================================ */

async function handleHybridWellness(
  answers: Record<number, string>,
  language: string
) {
  try {
    const prompt = `
You are an Ayurvedic expert.
Return ONLY valid JSON.

{
  "recommendation": "",
  "practices": [],
  "herbs_spices": [],
  "daily_routine": ""
}

User profile:
${JSON.stringify(answers)}

Language: ${language}
`

    const groqResponse = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        },
        body: JSON.stringify({
          model: "llama-3.1-8b-instant",
          messages: [{ role: "user", content: prompt }],
          temperature: 0.4,
        }),
      }
    )

    const data = await groqResponse.json()

    if (!data.choices || !data.choices[0]?.message?.content) {
      console.error("Groq returned invalid response:", data)
      return Response.json(
        { error: "AI response invalid" },
        { status: 500 }
      )
    }

    const text = data.choices[0].message.content.trim()

    let parsed

    try {
      parsed = JSON.parse(text)
    } catch (e) {
      console.error("Groq JSON parsing failed:", text)
      return Response.json(
        { error: "AI did not return valid JSON" },
        { status: 500 }
      )
    }

    return Response.json(parsed)

  } catch (error) {
    console.error("Hybrid wellness error:", error)
    return Response.json(
      { error: "Wellness generation failed" },
      { status: 500 }
    )
  }
}

/* ===============================
   PROMPT BUILDER
================================ */

function buildHybridPrompt(
  dbRecipes: any[],
  answers: Record<number, string>,
  language: string
) {
  return `
You are a culinary intelligence system.

You are given real recipes from a verified database.
DO NOT invent recipes.
ONLY use recipes provided.

Score each recipe based on:
1. Taste match
2. Cooking time suitability
3. Health suitability
4. Dietary compatibility

Return ONLY JSON:

{
  "recipes": [
    {
      "name": "",
      "score": number,
      "tasteMatchScore": number,
      "healthScore": number,
      "timeMatchScore": number,
      "whyRecommended": "",
      "estimatedTime": ""
    }
  ]
}

Database Recipes:
${JSON.stringify(dbRecipes)}

User Preferences:
${JSON.stringify(answers)}

Language: ${language}
`
}

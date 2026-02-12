const BASE_URL = "https://api.foodoscope.com"

export async function getRecipes(page = 1, limit = 15) {
  const apiKey = process.env.FOODSCOPE_API_KEY
  if (!apiKey) return []

  try {
    const response = await fetch(
      `${BASE_URL}/recipe2-api/recipe/recipesinfo?page=${page}&limit=${limit}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
      }
    )

    if (!response.ok) {
      console.error("Foodoscope error:", response.status)
      return []
    }

    const data = await response.json()

    return data?.payload?.data || []
  } catch (error) {
    console.error("Foodoscope fetch failed:", error)
    return []
  }
}

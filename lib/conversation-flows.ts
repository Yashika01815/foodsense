import { Language } from './types'

export interface ConversationFlow {
  title: string
  description: string
  steps: Array<{
    step: number
    question: string
    placeholder: string
    helpText?: string
  }>
}

export const recipeFlowEN: ConversationFlow = {
  title: 'Recipe Generator',
  description: 'Let\'s create a personalized recipe just for you!',
  steps: [
    { step: 1, question: 'What\'s your dietary preference?', placeholder: 'e.g., vegetarian, vegan, non-vegetarian', helpText: 'Help us understand your dietary choices' },
    { step: 2, question: 'Which cuisine would you like to explore?', placeholder: 'e.g., Indian, Italian, Mexican', helpText: 'Choose your favorite cuisine type' },
    { step: 3, question: 'How much time do you have to cook?', placeholder: 'e.g., quick (15-30 min), medium (30-60 min), elaborate', helpText: 'Time available for cooking' },
    { step: 4, question: 'What equipment do you have available?', placeholder: 'e.g., stovetop, oven, microwave, pressure cooker', helpText: 'Available cooking equipment' },
    { step: 5, question: 'Any dietary restrictions or allergies?', placeholder: 'e.g., gluten-free, nut-free, dairy-free', helpText: 'Health considerations and allergies' },
    { step: 6, question: 'Preferred ingredient type?', placeholder: 'e.g., organic, local, budget-friendly', helpText: 'Ingredient preferences' },
    { step: 7, question: 'What\'s your preferred spice level?', placeholder: 'e.g., mild, medium, hot, very spicy', helpText: 'How spicy do you like your food?' },
    { step: 8, question: 'What\'s your protein preference?', placeholder: 'e.g., chicken, fish, tofu, lentils, beans', helpText: 'Protein choice for the recipe' },
    { step: 9, question: 'Any favorite vegetables?', placeholder: 'e.g., spinach, tomatoes, bell peppers, broccoli', helpText: 'Vegetables you enjoy' },
    { step: 10, question: 'Preferred grain or base?', placeholder: 'e.g., rice, wheat, millet, quinoa, pasta', helpText: 'Base ingredient for the dish' },
    { step: 11, question: 'What\'s the occasion?', placeholder: 'e.g., weeknight dinner, weekend meal, special occasion', helpText: 'When are you planning to eat this?' },
    { step: 12, question: 'How many servings do you need?', placeholder: 'e.g., 1, 2, 4, 6 servings', helpText: 'Number of people to serve' },
    { step: 13, question: 'Any special requests or preferences?', placeholder: 'e.g., low-oil, traditional style, modern twist', helpText: 'Final preferences for your recipe' },
  ],
}

export const recipeFlowHI: ConversationFlow = {
  title: 'रेसिपी जनरेटर',
  description: 'आइए आपके लिए एक व्यक्तिगत रेसिपी बनाते हैं!',
  steps: [
    { step: 1, question: 'आपकी आहार वरीयता क्या है?', placeholder: 'उदा., शाकाहारी, वीगन, मांसाहारी', helpText: 'अपनी आहार पसंद बताएं' },
    { step: 2, question: 'आप कौन सा पकवान बनाना चाहते हैं?', placeholder: 'उदा., भारतीय, इतालवी, मैक्सिकन', helpText: 'अपना पसंदीदा पकवान चुनें' },
    { step: 3, question: 'आपके पास खाना बनाने के लिए कितना समय है?', placeholder: 'उदा., तेज (15-30 मिनट), मध्यम (30-60 मिनट)', helpText: 'खाना बनाने के लिए उपलब्ध समय' },
    { step: 4, question: 'आपके पास कौन से बर्तन/उपकरण हैं?', placeholder: 'उदा., गैस, ओवन, माइक्रोवेव, प्रेशर कुकर', helpText: 'खाना बनाने के उपकरण' },
    { step: 5, question: 'कोई आहार प्रतिबंध या एलर्जी है?', placeholder: 'उदा., लस मुक्त, मूंगफली मुक्त, दूध मुक्त', helpText: 'स्वास्थ्य संबंधी विचार' },
    { step: 6, question: 'आप किस प्रकार की सामग्री पसंद करते हैं?', placeholder: 'उदा., जैविक, स्थानीय, बजट के अनुकूल', helpText: 'सामग्री की पसंद' },
    { step: 7, question: 'आपको कितना मसाला पसंद है?', placeholder: 'उदा., हल्का, मध्यम, तीखा, बहुत तीखा', helpText: 'आप कितना मसालेदार खाना पसंद करते हैं?' },
    { step: 8, question: 'आप कौन सा प्रोटीन पसंद करते हैं?', placeholder: 'उदा., चिकन, मछली, टोफू, दाल, बीन्स', helpText: 'रेसिपी के लिए प्रोटीन की पसंद' },
    { step: 9, question: 'कोई पसंदीदा सब्जियां?', placeholder: 'उदा., पालक, टमाटर, शिमला मिर्च, ब्रोकोली', helpText: 'आप जिन सब्जियों को पसंद करते हैं' },
    { step: 10, question: 'अनाज या आधार पसंद?', placeholder: 'उदा., चावल, गेहूं, ज्वार, क्विनोआ, पास्ता', helpText: 'डिश के लिए आधार सामग्री' },
    { step: 11, question: 'यह किस अवसर के लिए है?', placeholder: 'उदा., हफ्ते की रात, सप्ताहांत, विशेष अवसर', helpText: 'आप इसे कब खाने की योजना बना रहे हैं?' },
    { step: 12, question: 'आपको कितने सर्विंग चाहिए?', placeholder: 'उदा., 1, 2, 4, 6 सर्विंग', helpText: 'कितने लोगों के लिए परोसना है' },
    { step: 13, question: 'कोई विशेष अनुरोध या पसंद?', placeholder: 'उदा., कम तेल, पारंपरिक शैली, आधुनिक मोड़', helpText: 'अपनी रेसिपी के लिए अंतिम वरीयताएं' },
  ],
}

export const wellnessFlowEN: ConversationFlow = {
  title: 'Ayurvedic Wellness Guide',
  description: 'Let\'s understand your constitution and create a wellness plan!',
  steps: [
    { step: 1, question: 'What is your Ayurvedic body type (Dosha)?', placeholder: 'e.g., Vata, Pitta, Kapha, or mixed', helpText: 'Learn about your unique constitution' },
    { step: 2, question: 'What health imbalance are you experiencing?', placeholder: 'e.g., digestion issues, low energy, anxiety, inflammation', helpText: 'Describe any health concerns' },
    { step: 3, question: 'What is your primary health goal?', placeholder: 'e.g., better digestion, weight management, stress relief, energy boost', helpText: 'What do you want to improve?' },
    { step: 4, question: 'What\'s the current season?', placeholder: 'e.g., spring, summer, autumn, winter', helpText: 'Seasonal factors affect wellness' },
    { step: 5, question: 'Any dietary or lifestyle preferences?', placeholder: 'e.g., prefer warm foods, early rising, yoga practice', helpText: 'Your wellness preferences' },
  ],
}

export const wellnessFlowHI: ConversationFlow = {
  title: 'आयुर्वेदिक कल्याण गाइड',
  description: 'आइए आपके संविधान को समझें और एक कल्याण योजना बनाएं!',
  steps: [
    { step: 1, question: 'आपका आयुर्वेदिक शरीर प्रकार (दोष) क्या है?', placeholder: 'उदा., वात, पित्त, कफ, या मिश्रित', helpText: 'अपने अनूठे संविधान के बारे में जानें' },
    { step: 2, question: 'आप कौन सा स्वास्थ्य असंतुलन अनुभव कर रहे हैं?', placeholder: 'उदा., पाचन समस्या, कम ऊर्जा, चिंता, सूजन', helpText: 'अपनी स्वास्थ्य समस्याओं का वर्णन करें' },
    { step: 3, question: 'आपका प्राथमिक स्वास्थ्य लक्ष्य क्या है?', placeholder: 'उदा., बेहतर पाचन, वजन प्रबंधन, तनाव राहत, ऊर्जा बढ़ाना', helpText: 'आप क्या सुधारना चाहते हैं?' },
    { step: 4, question: 'वर्तमान मौसम क्या है?', placeholder: 'उदा., वसंत, गर्मी, शरद, सर्दी', helpText: 'मौसम कल्याण को प्रभावित करता है' },
    { step: 5, question: 'कोई आहार या जीवनशैली पसंद है?', placeholder: 'उदा., गर्म खाना, जल्दी उठना, योग अभ्यास', helpText: 'आपकी कल्याण वरीयताएं' },
  ],
}

export function getFlow(mode: 'recipe' | 'wellness', language: Language): ConversationFlow {
  if (mode === 'recipe') {
    return language === 'en' ? recipeFlowEN : recipeFlowHI
  }
  return language === 'en' ? wellnessFlowEN : wellnessFlowHI
}

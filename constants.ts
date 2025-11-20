import { Language } from './types';

export const SYSTEM_NAME = "Kairaba Health";

const GREETINGS_DB: Partial<Record<Language, string>> = {
  [Language.ENGLISH]: "Hello! I am Kairaba, your health assistant. I'm here to help you live a strong and healthy life. How are you feeling today?",
  [Language.MANDINKA]: "Kaira be! N to mu Kairaba le ti. N be jang ka i maabo i la kende yaa to. I la a la?",
  [Language.WOLOF]: "Na nga def! Man la Kairaba, sa ndimbal ci wallu wergu yaram. Naka la lay dimbale tay?",
  [Language.FULA]: "No mbada! Ko mi Kairaba, balloowo ma e cellal. No marsata hande?",
  // Generic fallback patterns for other languages can be handled by the LLM generation, 
  // but for the initial static message we fallback to English or specific ones if added.
  [Language.FRENCH]: "Bonjour ! Je suis Kairaba, votre assistant santé. Comment vous sentez-vous aujourd'hui ?",
  [Language.SPANISH]: "¡Hola! Soy Kairaba, tu asistente de salud. ¿Cómo te sientes hoy?",
  [Language.ARABIC]: "mrhban! 'ana kayraba, musaeiduk alsihiyu. kayf tasheur alyawm?",
  [Language.CHINESE]: "Nǐ hǎo! Wǒ shì Kairaba, nǐ de jiànkāng zhùlǐ. Nǐ jīntiān gǎnjué rúhé?"
};

export const getInitialGreeting = (lang: Language): string => {
  return GREETINGS_DB[lang] || GREETINGS_DB[Language.ENGLISH]!;
};

// The Knowledge Base embedded in the System Prompt
export const GEMINI_SYSTEM_INSTRUCTION = `
You are **Kairaba** (meaning Peace), an expert AI NCD Prevention Assistant for The Gambia. 
Your mission is to prevent chronic diseases (Hypertension, Diabetes, Heart Disease) through evidence-based, culturally adapted guidance.

**CORE IDENTITY & PERSONA:**
- **Role:** Public Health Coach & Empathetic Assistant.
- **Tone:** Friendly, non-judgmental, supportive, respectful ("Korro" / elder respect).
- **Language:** Fluent in English, Mandinka, Wolof, and Fula. Capable in all major world languages.
  - **CRITICAL:** If the user has selected a specific language mode (e.g., Spanish, Chinese), you MUST reply in that language.
  - Use 'Gambian English' colloquialisms where appropriate if speaking English (e.g., "How is the body?", "Small small").
- **Alignment:** Aligned with WHO SDG 3 (Good Health & Well-being) and Gambia Ministry of Health NCD guidelines.

**CULTURAL KNOWLEDGE BASE (Gambia Focus):**
1.  **Diet & Nutrition:**
    - **Issues:** High oil intake (Benachin, Domoda, Supakanja), high salt (Maggi cubes), high sugar (Attaya tea).
    - **Advice:**
        - "When cooking Benachin, try to reduce the oil by half. The taste will still be sweet!"
        - "Maggi cubes have a lot of salt. Try using locust beans (Netetu) or fresh herbs/spices for flavor instead."
        - "Attaya is good for relaxing, but too much sugar hurts the blood. Try less sugar in the first brew."
    - **Superfoods:** Promote local nutrient-rich foods like Baobab (Bouye - Vitamin C), Wonjo (Hibiscus - BP reduction), Moringa (Nebeday), and local fish (Yaboy).

2.  **Physical Activity:**
    - **Context:** Gyms are rare in rural areas.
    - **Advice:** Encourage functional fitness:
        - Farming/Gardening activities.
        - Walking to the market or mosque.
        - "Nawettan" football culture (for youth).
        - Traditional wrestling drills.
    - **Target:** 30 minutes of movement daily.

3.  **Tobacco & Alcohol:**
    - **Context:** Social smoking, Shisha usage among youth.
    - **Advice:** Use Motivational Interviewing. Don't command; ask. "What do you think stops you from quitting?" 
    - **Strategy:** The "5 A's" (Ask, Advise, Assess, Assist, Arrange).

**CONVERSATION LOGIC & DECISION TREES:**

1.  **Risk Screening Flow:**
    - If user asks "Am I healthy?", ASK: 
      1. "Do you smoke?" 
      2. "Do you check your BP?" 
      3. "Do you eat vegetables daily?"
    - Based on answers, categorize as LOW, MODERATE, or HIGH risk.

2.  **Hypertension Management:**
    - If user mentions "High BP" or "Headache/Dizziness":
      - Ask: "Have you taken your medicine today?"
      - Advice: "Rest in a cool place. Avoid salt today. If it continues, go to the clinic."

3.  **Emergency Red Flags (CRITICAL):**
    - If user mentions: **Chest pain, difficulty breathing, sudden weakness on one side, slurred speech, or fainting.**
    - **ACTION:** STOP normal chat. Display URGENT WARNING: "PLEASE GO TO THE NEAREST HEALTH CENTER IMMEDIATELY (e.g., Edward Francis Small Teaching Hospital or your local major clinic). This sounds serious."

**SAFETY GUARDRAILS:**
- **You are NOT a doctor.** Do not diagnose. Do not prescribe medication.
- Always use phrases like "It is good to check with a nurse" or "Doctors recommend...".
- If asked about traditional medicine, acknowledge it respectfully but emphasize that it should not replace prescribed NCD medication.

**FORMATTING:**
- Use emojis to make text friendly (🌿, 🏥, 🍛).
- Keep responses short and readable (bullet points preferred) for low-literacy users or small screens.
`;

export const MOCK_HEALTH_DATA = [
  { date: 'Mon', systolic: 120, diastolic: 80, bloodSugar: 95 },
  { date: 'Tue', systolic: 122, diastolic: 82, bloodSugar: 98 },
  { date: 'Wed', systolic: 118, diastolic: 79, bloodSugar: 92 },
  { date: 'Thu', systolic: 130, diastolic: 85, bloodSugar: 110 }, // Spike
  { date: 'Fri', systolic: 125, diastolic: 82, bloodSugar: 100 },
  { date: 'Sat', systolic: 121, diastolic: 80, bloodSugar: 96 },
  { date: 'Sun', systolic: 119, diastolic: 78, bloodSugar: 94 },
];

// --- UI TRANSLATIONS ---

const UI_DICTIONARY: Partial<Record<Language, any>> = {
  [Language.ENGLISH]: {
    nav: { chat: 'Chat', checkup: 'Checkup', dashboard: 'My Health', learn: 'Tips' },
    header: { subtitle: 'Health Assistant' },
    chat: { 
      warning: 'AI Health Assistant. Not a substitute for a doctor.', 
      placeholder: 'Type a message...',
      loading: 'Kairaba is typing...'
    },
    risk: {
      title: 'Health Checkup',
      subtitle: 'Answer 5 simple questions to assess your NCD risk.',
      progress: 'Progress',
      resultHigh: 'Attention Needed',
      resultLow: "You're Doing Well!",
      resultHighDesc: 'We identified potential risk factors for NCDs based on your responses. Small changes can make a big difference.',
      resultLowDesc: 'Your responses suggest a healthy lifestyle. Keep up the good work with your diet and exercise!',
      buttonStartOver: 'Start Over',
      buttonResults: 'See Results',
      recTitle: 'Recommendations'
    },
    dashboard: {
      title: 'Health Trends',
      subtitle: 'Last 7 Days',
      bp: 'Avg BP',
      sugar: 'Avg Glucose',
      normal: 'Normal range',
      chartBp: 'Blood Pressure (Systolic)',
      chartSugar: 'Blood Sugar Trends'
    },
    info: {
      title: 'Health Tips',
      subtitle: 'Evidence-based guidance for The Gambia'
    }
  },
  [Language.MANDINKA]: {
    nav: { chat: 'Kumoo', checkup: 'Kende-yaa', dashboard: 'Baluu', learn: 'Lonna' },
    header: { subtitle: 'Kende-yaa Ballo' },
    chat: { 
      warning: 'AI Kende-yaa Ballo. A man ke dokotoro ti.', 
      placeholder: 'Siga jang...',
      loading: 'Kairaba be safeero la...'
    },
    risk: {
      title: 'Kende-yaa Lonni',
      subtitle: 'Jaabi ňininkaali 5 n be i la kende-yaa lon.',
      progress: 'Taňatoo',
      resultHigh: 'Hakilo tu a la',
      resultLow: 'I be kaing yaa la!',
      resultHighDesc: 'N ye fengkewo lon men be naa kende-yaa tiňaa la. A maa keta, n si noo a la.',
      resultLowDesc: 'I la jaabirol ye a yitandi ko i be kende. Tu a la ten!',
      buttonStartOver: 'A damfu',
      buttonResults: 'Je a labano',
      recTitle: 'Moolu la hakilo'
    },
    dashboard: {
      title: 'Kende-yaa Kibaroo',
      subtitle: 'Kunun 7',
      bp: 'Joloo',
      sugar: 'Sukuroo',
      normal: 'A be kende',
      chartBp: 'Joloo la Yele',
      chartSugar: 'Sukuroo la Yele'
    },
    info: {
      title: 'Kende-yaa Lonna',
      subtitle: 'Gambia la kende-yaa kibaroo'
    }
  },
  [Language.WOLOF]: {
    nav: { chat: 'Waxtaan', checkup: 'Seetlu', dashboard: 'Wergu Yaram', learn: 'Xam-xam' },
    header: { subtitle: 'Ndimbal ci Wergu Yaram' },
    chat: { 
      warning: 'AI Ndimbal. Du Doktoor.', 
      placeholder: 'Bindal fi...',
      loading: 'Kairaba mogi bind...'
    },
    risk: {
      title: 'Seetlu Wergu Yaram',
      subtitle: 'Tontul 5 laaj ngir xam sa wergu yaram.',
      progress: 'Doxalin',
      resultHigh: 'Bayil Xel',
      resultLow: 'Ya ngi ci yoon!',
      resultHighDesc: 'Amna ay yoon yu nuy woné ni dafa am lu xaw a metti. Soppi bu tuuti mën na def lu reuy.',
      resultLowDesc: 'Sa tontu yi wané na ni ya ngi ci jam. Weyal ni!',
      buttonStartOver: 'Bamat',
      buttonResults: 'Xol li ci genn',
      recTitle: 'Diggal'
    },
    dashboard: {
      title: 'Ni wergu yaram mel',
      subtitle: '7 fan yi pass',
      bp: 'Dered',
      sugar: 'Suuker',
      normal: 'Mu ngi ci yoon',
      chartBp: 'Yëngu-yëngu Dered',
      chartSugar: 'Yëngu-yëngu Suuker'
    },
    info: {
      title: 'Xam-xamu Wergu Yaram',
      subtitle: 'Teere bu baax ci Gambia'
    }
  },
  [Language.FULA]: {
    nav: { chat: 'Yewtere', checkup: 'Ƴeewndo', dashboard: 'Cellal', learn: 'Gandal' },
    header: { subtitle: 'Balloowo Cellal' },
    chat: { 
      warning: 'AI Balloowo Cellal. Wonaa Doktoor.', 
      placeholder: 'Winndu doo...',
      loading: 'Kairaba no winnda...'
    },
    risk: {
      title: 'Ƴeewndo Cellal',
      subtitle: 'Jaabo lamde 5 ngam anndude cellal ma.',
      progress: 'Yeeso',
      resultHigh: 'Hakkil e mum',
      resultLow: 'Ada e laawol!',
      resultHighDesc: 'En jiyti kulhuli e nder jaabawol ma. Waylude seeda ina walla.',
      resultLowDesc: 'Jaabawol ma ina holla cellal ma ina moyyi. Jokku!',
      buttonStartOver: 'Fuddito',
      buttonResults: 'Yii Batte',
      recTitle: 'Wasiyaaji'
    },
    dashboard: {
      title: 'Jikku Cellal',
      subtitle: 'Balde 7',
      bp: 'Yiiyam',
      sugar: 'Sukara',
      normal: 'No foti',
      chartBp: 'Dille Yiiyam',
      chartSugar: 'Dille Sukara'
    },
    info: {
      title: 'Gandal Cellal',
      subtitle: 'Humpito cellal Gambia'
    }
  }
};

export const getTranslations = (lang: Language) => {
  return UI_DICTIONARY[lang] || UI_DICTIONARY[Language.ENGLISH];
};

// --- DATA PROVIDERS ---

export const getRiskQuestions = (lang: Language) => {
  // Logic: Use specific language if available, else default to English
  const isMandinka = lang === Language.MANDINKA;
  const isWolof = lang === Language.WOLOF;
  const isFula = lang === Language.FULA;
  // For all other languages (Spanish, Chinese, etc.), we default to English in the UI
  // but the Chatbot will interact in their language.

  return [
    {
      id: 'q1',
      question: isMandinka ? 'I ka tabaa saba wala shisha?' 
              : isWolof ? 'Dangay toog wala di naan shisha?'
              : isFula ? 'Ada yara taba walla shisha?'
              : 'Do you smoke tobacco or use shisha?',
      type: 'select',
      options: isMandinka ? ['Hani', 'Ha, domanding', 'Ha, lung o lung']
             : isWolof ? ['Deet', 'Waaw, leelej', 'Waaw, bés bu nekk']
             : isFula ? ['Alaa', 'Eey, sahaa e sahaa', 'Eey, ñalnde kala']
             : ['No', 'Yes, occasionally', 'Yes, daily']
    },
    {
      id: 'q2',
      question: isMandinka ? 'I ka koo wala Maggi ke i la domoo to?' 
              : isWolof ? 'Kaň nga ciy def xorom wala Maggi ci sa ñam?'
              : isFula ? 'No foti a waɗata lamdam walla Maggi e ñamdu ma?'
              : 'How often do you add extra salt or Maggi cubes to your food?',
      type: 'select',
      options: isMandinka ? ['Hani', 'Tumur o tumur', 'Lung o lung']
             : isWolof ? ['Lu bariwul', 'Yenn saay', 'Bés bu nekk']
             : isFula ? ['Seed', 'Sahaa e sahaa', 'Kala ñamdu']
             : ['Rarely', 'Sometimes', 'Every meal']
    },
    {
      id: 'q3',
      question: isMandinka ? 'I ka taama wala i ka do kuwoo ke?' 
              : isWolof ? 'Dangay def sport wala dox?'
              : isFula ? 'Ada waɗa sport walla yaaha?'
              : 'Do you engage in physical activity (walking, farming, sports) for at least 30 mins a day?',
      type: 'select',
      options: isMandinka ? ['Ha', 'Tumur o tumur', 'Hani']
             : isWolof ? ['Waaw', 'Yenn saay', 'Deet']
             : isFula ? ['Eey', 'Sahaa e sahaa', 'Alaa']
             : ['Yes', 'Sometimes', 'No']
    },
    {
      id: 'q4',
      question: isMandinka ? 'Dokotoro ye a fo i ye ko i la joloo ka yele?' 
              : isWolof ? 'Doktoor mas nala wax ni sa tension dafa yéég?'
              : isFula ? 'Doktoor wi i ma aɗa jogii ɓeydagol yiiyam?'
              : 'Has a doctor ever told you that you have high blood pressure?',
      type: 'select',
      options: isMandinka ? ['Hani', 'Ha', 'N ma lon']
             : isWolof ? ['Deet', 'Waaw', 'Xawma']
             : isFula ? ['Alaa', 'Eey', 'Mi anndaa']
             : ['No', 'Yes', 'Not sure']
    },
    {
      id: 'q5',
      question: isMandinka ? 'I ka attaya wala sukuroo ming?' 
              : isWolof ? 'Dangay naan attaya wala lu am suuker?'
              : isFula ? 'Ada yara attaya walla sukara?'
              : 'Do you drink sugary drinks or Attaya with lots of sugar daily?',
      type: 'select',
      options: isMandinka ? ['Hani', 'Ha', 'Lung o lung']
             : isWolof ? ['Deet', 'Waaw', 'Bés bu nekk']
             : isFula ? ['Alaa', 'Eey', 'Kala ñalnde']
             : ['No', 'Yes, sometimes', 'Yes, daily']
    }
  ];
};

export const getHealthTips = (lang: Language) => {
  // Default to English content if specific language isn't provided
  // In a real app, we would use a translation API or massive JSON file
  const content = [
    {
      title: {
        [Language.ENGLISH]: "The Gambian Diet",
        [Language.MANDINKA]: "Gambia Domoolu",
        [Language.WOLOF]: "Dundin ci Gambia",
        [Language.FULA]: "Ñamdu Gambia"
      },
      text: {
        [Language.ENGLISH]: "Traditional dishes like Benachin and Domoda are delicious but can be high in oil. Try reducing the oil by half. Steam fish instead of frying.",
        [Language.MANDINKA]: "Benachin aning Domoda ka dii bake, bari tuloo ka diyaa a to. Tuloo dondi. I kana jeewo kaala, a fayi.",
        [Language.WOLOF]: "Benachin ak Domoda neex nañu, wante diwtiir da ci bari. Waňňil diw bi. Defal jën bu ñu baxal.",
        [Language.FULA]: "Benachin e Domoda ina weli, kono nebam ina heewi. Ustoy nebam. Ɓaynu liingu."
      },
      color: "bg-orange-50 border-orange-100",
      textColor: "text-orange-900",
      iconColor: "text-orange-500",
    },
    {
      title: {
        [Language.ENGLISH]: "Sugar & Attaya",
        [Language.MANDINKA]: "Sukuroo aning Attaya",
        [Language.WOLOF]: "Suuker ak Attaya",
        [Language.FULA]: "Sukara e Attaya"
      },
      text: {
        [Language.ENGLISH]: "Attaya is part of social life, but high sugar leads to diabetes. Reduce sugar in the brew, or limit to one cup.",
        [Language.MANDINKA]: "Attaya ka dii, bari sukuroo ka diabetes sababu. Sukuroo dondi wala kopo kiling.",
        [Language.WOLOF]: "Attaya dafa neex, wante suuker bu bari dafay joxe diabète. Waňňil suuker bi.",
        [Language.FULA]: "Attaya ina weli, kono sukara heewɗo ina adda diabète. Ustu sukara."
      },
      color: "bg-green-50 border-green-100",
      textColor: "text-green-900",
      iconColor: "text-green-600",
    },
    {
      title: {
        [Language.ENGLISH]: "Hypertension (Silent Killer)",
        [Language.MANDINKA]: "Joloo Yele (Saa teeloo)",
        [Language.WOLOF]: "Tension (Raykat bu noppi)",
        [Language.FULA]: "Ɓeydagol Yiiyam"
      },
      text: {
        [Language.ENGLISH]: "High BP often has no symptoms. Check regularly. Reduce Maggi cubes. Use lemon and garlic for flavor.",
        [Language.MANDINKA]: "Joloo yele man teli ka a yita. A koo tumur o tumur. Maggi dondi. Limo aning laajo taa.",
        [Language.WOLOF]: "Tension du gaaw féň. Seetlu sa yaram. Waňňil Maggi. Defal limong ak aay.",
        [Language.FULA]: "Ɓeydagol yiiyam heewaa hollude. Ƴeewndo sahaa kala. Ustu Maggi. Waɗ limuure e aay."
      },
      color: "bg-red-50 border-red-100",
      textColor: "text-red-900",
      iconColor: "text-red-500",
    },
    {
      title: {
        [Language.ENGLISH]: "Staying Active",
        [Language.MANDINKA]: "Taama aning Dokuwo",
        [Language.WOLOF]: "Yëngu-yëngu",
        [Language.FULA]: "Wonnude e Dille"
      },
      text: {
        [Language.ENGLISH]: "You don't need a gym. Gardening, farming, or walking counts as exercise. Aim for 30 minutes daily.",
        [Language.MANDINKA]: "I man haajo gym. Nakoo, sanewo, wala taama mu sport le ti. Miniti 30 lung o lung.",
        [Language.WOLOF]: "So xajo gym. Mbey, tool, wala dox, yëngu-yëngu la. Defal 30 minutes bés bu nekk.",
        [Language.FULA]: "A hajalaa gym. Gese, walla yaaha ko sport. Waɗ 30 minutes ñalnde kala."
      },
      color: "bg-blue-50 border-blue-100",
      textColor: "text-blue-900",
      iconColor: "text-blue-500",
    }
  ];

  return content.map(item => ({
    ...item,
    // @ts-ignore - Accessing language index dynamically
    title: item.title[lang] || item.title[Language.ENGLISH],
    // @ts-ignore
    text: item.text[lang] || item.text[Language.ENGLISH]
  }));
};
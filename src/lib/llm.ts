import OpenAI from "openai";

// Initialize OpenAI client pointing to LM Studio (or any OpenAI-compatible server)
const openai = new OpenAI({
  baseURL: process.env.LLM_BASE_URL || "http://localhost:1234/v1",
  apiKey: process.env.LLM_API_KEY || "lm-studio",
});

// Marketing psychology frameworks
const MARKETING_FRAMEWORKS = {
  AIDA: "Attention, Interest, Desire, Action - Guide readers through a compelling journey",
  PAS: "Problem, Agitate, Solution - Highlight pain points and offer solutions",
  BAB: "Before, After, Bridge - Show transformation and how to achieve it",
  "4Ps": "Promise, Picture, Proof, Push - Make compelling offers with evidence",
  FOMO: "Fear of Missing Out - Create urgency and scarcity",
  SOCIAL_PROOF: "Leverage testimonials, numbers, and authority",
};

// Platform-specific optimizations
const PLATFORM_CONFIGS = {
  linkedin: {
    maxLength: 3000,
    tone: "professional",
    hashtagCount: "3-5",
    bestPractices: "Use bullet points, tell stories, share insights",
  },
  twitter: {
    maxLength: 280,
    tone: "concise and punchy",
    hashtagCount: "1-2",
    bestPractices: "Hook in first line, use threads for longer content",
  },
  instagram: {
    maxLength: 2200,
    tone: "authentic and visual",
    hashtagCount: "5-10",
    bestPractices: "Start with a hook, use emojis strategically, call to action",
  },
  facebook: {
    maxLength: 63206,
    tone: "conversational",
    hashtagCount: "2-3",
    bestPractices: "Ask questions, share stories, encourage comments",
  },
  tiktok: {
    maxLength: 2200,
    tone: "trendy and relatable",
    hashtagCount: "3-5",
    bestPractices: "Hook immediately, use trending sounds/formats",
  },
  youtube: {
    maxLength: 5000,
    tone: "informative and engaging",
    hashtagCount: "3-5",
    bestPractices: "Strong titles, clear value proposition, timestamps",
  },
};

export interface GenerateContentOptions {
  topic: string;
  platform: keyof typeof PLATFORM_CONFIGS;
  companyName?: string;
  useMarketingEnhancement?: boolean;
  framework?: keyof typeof MARKETING_FRAMEWORKS;
}

export async function generateContent(options: GenerateContentOptions): Promise<string> {
  const { topic, platform, companyName = "", useMarketingEnhancement = true, framework } = options;
  const config = PLATFORM_CONFIGS[platform];

  let systemPrompt = `You are an expert social media content creator and marketing copywriter. 
You create highly engaging, viral-worthy content optimized for ${platform}.

Platform Guidelines for ${platform}:
- Maximum length: ${config.maxLength} characters
- Tone: ${config.tone}
- Hashtags: ${config.hashtagCount}
- Best practices: ${config.bestPractices}`;

  if (useMarketingEnhancement) {
    systemPrompt += `

Apply marketing psychology principles:
${Object.entries(MARKETING_FRAMEWORKS)
  .map(([key, value]) => `- ${key}: ${value}`)
  .join("\n")}

${framework ? `Focus especially on the ${framework} framework: ${MARKETING_FRAMEWORKS[framework]}` : ""}`;
  }

  if (companyName) {
    systemPrompt += `\n\nCompany/Brand: ${companyName}`;
  }

  systemPrompt += `

Important:
- Create content that drives engagement (likes, comments, shares)
- Use compelling hooks that stop the scroll
- Include a clear call to action
- Make it shareable and memorable`;

  const userPrompt = `Create a high-converting ${platform} post about: ${topic}

Requirements:
1. Start with an attention-grabbing hook
2. Provide valuable content
3. End with a call to action
4. Include relevant hashtags
5. Keep it within ${config.maxLength} characters`;

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.8,
      max_tokens: 1000,
    });

    return completion.choices[0]?.message?.content || "Error generating content";
  } catch (error) {
    console.error("LLM Error:", error);
    throw new Error(`Failed to generate content: ${error}`);
  }
}

export interface AnalyzeViralPotentialOptions {
  content: string;
  platform: string;
}

export async function analyzeViralPotential(options: AnalyzeViralPotentialOptions): Promise<{
  score: number;
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
}> {
  const { content, platform } = options;

  const prompt = `Analyze this ${platform} post for viral potential:

"${content}"

Provide a JSON response with:
{
  "score": <0-100>,
  "strengths": ["list of what works well"],
  "weaknesses": ["list of areas to improve"],
  "suggestions": ["specific improvement recommendations"]
}`;

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "system",
          content: "You are a viral content analyst. Always respond with valid JSON.",
        },
        { role: "user", content: prompt },
      ],
      temperature: 0.3,
    });

    const response = completion.choices[0]?.message?.content || "{}";
    return JSON.parse(response);
  } catch (error) {
    console.error("Analysis Error:", error);
    return {
      score: 0,
      strengths: [],
      weaknesses: ["Failed to analyze content"],
      suggestions: ["Try again later"],
    };
  }
}

export interface ChatWithCopilotOptions {
  message: string;
  context?: {
    currentDraft?: string;
    platform?: string;
    companyName?: string;
  };
  conversationHistory?: Array<{ role: "user" | "assistant"; content: string }>;
}

export async function chatWithCopilot(options: ChatWithCopilotOptions): Promise<string> {
  const { message, context, conversationHistory = [] } = options;

  let systemPrompt = `You are an AI co-pilot for social media marketing. You help users:
- Refine and improve their content
- Generate hook variations
- Adapt content for different platforms
- Suggest hashtags and engagement strategies
- Apply marketing psychology principles
- Provide strategic advice

You are knowledgeable, helpful, and focused on driving results.`;

  if (context?.currentDraft) {
    systemPrompt += `\n\nCurrent draft being worked on:\n"${context.currentDraft}"`;
  }

  if (context?.platform) {
    systemPrompt += `\n\nTarget platform: ${context.platform}`;
  }

  if (context?.companyName) {
    systemPrompt += `\n\nBrand/Company: ${context.companyName}`;
  }

  const messages: Array<{ role: "system" | "user" | "assistant"; content: string }> = [
    { role: "system", content: systemPrompt },
    ...conversationHistory.map((msg) => ({
      role: msg.role as "user" | "assistant",
      content: msg.content,
    })),
    { role: "user", content: message },
  ];

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages,
      temperature: 0.7,
      max_tokens: 1000,
    });

    return completion.choices[0]?.message?.content || "I couldn't generate a response. Please try again.";
  } catch (error) {
    console.error("Copilot Error:", error);
    throw new Error(`Failed to get copilot response: ${error}`);
  }
}

export { PLATFORM_CONFIGS, MARKETING_FRAMEWORKS };


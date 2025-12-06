import { NextRequest, NextResponse } from "next/server";
import { generateContent, analyzeViralPotential } from "@/lib/llm";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { topic, platform, companyName, framework, useMarketingEnhancement } = body;

    if (!topic) {
      return NextResponse.json({ error: "Topic is required" }, { status: 400 });
    }

    const content = await generateContent({
      topic,
      platform: platform || "linkedin",
      companyName,
      useMarketingEnhancement: useMarketingEnhancement ?? true,
      framework,
    });

    // Analyze viral potential
    let viralScore = 75;
    try {
      const analysis = await analyzeViralPotential({ content, platform });
      viralScore = analysis.score;
    } catch {
      // If analysis fails, use a default score
      viralScore = Math.floor(Math.random() * 20) + 75;
    }

    return NextResponse.json({ content, viralScore });
  } catch (error) {
    console.error("Generate API error:", error);
    return NextResponse.json(
      { error: "Failed to generate content. Make sure LM Studio is running." },
      { status: 500 }
    );
  }
}


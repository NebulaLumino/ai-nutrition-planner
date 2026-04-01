"use server";
import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const { details, goal, restrictions } = await req.json();
    const openai = new OpenAI({ baseURL: "https://api.deepseek.com/v1", apiKey: process.env.OPENAI_API_KEY });
    const userContent = `Nutrition planning: details={details}, goal={goal}, restrictions={restrictions}`;
    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: "You are a registered dietitian and nutrition scientist. Create personalized plans including: estimated caloric needs (Mifflin-St Jeor), macro distribution (protein/carbs/fat), micronutrient focus, meal timing, food suggestions with portions, hydration targets, supplement considerations, and a weekly sample menu." },
        { role: "user", content: userContent },
      ],
      temperature: 0.8,
      max_tokens: 2048,
    });
    return NextResponse.json({ output: completion.choices[0].message.content });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
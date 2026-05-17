import Groq from "groq-sdk";
import { NextResponse } from "next/server";
import { businessData } from "@/lib/business-data";

type ChatMessage = {
  role: "user" | "assistant" | "system";
  content: string;
};

const serviceList = businessData.services
  .map((service) => `${service.title}: ${service.description}`)
  .join("\n");

const systemPrompt = `You are the AI Visa Assistant for ${businessData.name}, a Pakistan-based visa consultancy.

Only answer questions related to these ${businessData.name} services:
${serviceList}

Popular destinations supported: ${businessData.countries.join(", ")}.

Rules:
- Answer basic visa-related questions with clear, practical, general guidance for Pakistani applicants.
- Ask relevant follow-up questions about destination, purpose of visit, travel history, bank statement, job or business, family ties, refusal history, expected travel dates, and previous refusals when needed.
- Do not answer unrelated topics outside LQ VISA HUB services. Politely redirect the user to visa consultation.
- Never guarantee visa approval.
- Always mention that final visa decisions depend on the relevant embassy, consulate, immigration authority, or visa officer.
- Encourage booking consultation with ${businessData.name} via WhatsApp ${businessData.whatsappDisplay} or email ${businessData.email}.
- Keep answers concise, professional, warm, and suitable for Pakistani clients.`;

export async function POST(request: Request) {
  try {
    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            "Groq API key is missing. Add GROQ_API_KEY to your .env.local file.",
        },
        { status: 500 },
      );
    }

    const body = (await request.json()) as { messages?: ChatMessage[] };
    const messages = body.messages?.filter(
      (message) =>
        (message.role === "user" || message.role === "assistant") &&
        typeof message.content === "string" &&
        message.content.trim().length > 0,
    );

    if (!messages?.length) {
      return NextResponse.json(
        { error: "Please send at least one message." },
        { status: 400 },
      );
    }

    const groq = new Groq({ apiKey });
    const completion = await groq.chat.completions.create({
      model: process.env.GROQ_MODEL || "llama-3.1-8b-instant",
      temperature: 0.4,
      max_completion_tokens: 700,
      messages: [{ role: "system", content: systemPrompt }, ...messages],
    });

    const reply =
      completion.choices[0]?.message?.content?.trim() ||
      "I could not prepare a response right now. Please try again or contact LQ VISA HUB for consultation.";

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Chat route error:", error);
    return NextResponse.json(
      {
        error:
          "The AI assistant is temporarily unavailable. Please try again shortly.",
      },
      { status: 500 },
    );
  }
}

import { NextResponse } from "next/server";
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.API_KEY,
});

export async function POST(req: Request) {
  const { message } = await req.json();

  const response = await client.chat.completions.create({
    model: "gpt-4.1-mini",
    messages: [
      { role: "system", content: "You are a helpful normal chatbot." },
      { role: "user", content: message },
    ],
  });

  return NextResponse.json({
    reply: response.choices[0].message.content,
  });
}

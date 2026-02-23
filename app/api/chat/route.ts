import { OpenAI } from 'openai';
import { portfolioData } from '@/app/data/portfolio';

// 1. Point the client to Groq and use the new environment variable
const openai = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    const completion = await openai.chat.completions.create({
      model: "llama-3.1-8b-instant", 
      messages: [
        {
          role: "system",
          content: `You are a helpful assistant that answers questions about this person's portfolio and skills. Use only the following information to answer:\n\n${portfolioData}\n\nIf asked about something not in this information, politely say you don't have that information.`
        },
        {
          role: "user",
          content: message
        }
      ],
    });

    return Response.json({ 
      response: completion.choices[0].message.content 
    });

  } catch (error) {
    console.error('Error:', error);
    return Response.json({ error: 'Failed to get response' }, { status: 500 });
  }
}
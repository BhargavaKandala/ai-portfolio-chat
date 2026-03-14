import Groq from 'groq-sdk';
import { Pinecone } from '@pinecone-database/pinecone';

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const pinecone = new Pinecone({
  apiKey: process.env.PINECONE_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    // Step 1: Query Pinecone using searchRecords for integrated embeddings
    const index = pinecone.index(process.env.PINECONE_INDEX_NAME!);
    
    const searchResults = await index.namespace('portfolio').searchRecords({
      query: {
        topK: 3,
        inputs: { text: message }
      }
    });

    // Step 2: Extract relevant context from searchResults.result.hits
    // @ts-ignore - Pinecone SDK v7 types can be tricky
    const hits = searchResults.result?.hits || [];
    const relevantContext = hits
      .map((hit: any) => hit.fields?.text)
      .filter(Boolean)
      .join('\n\n');

    console.log('Retrieved context:', relevantContext);

    // Step 3: Send to Groq with context
    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content: `You are a helpful assistant answering questions about Bhargava Sharma Kandala's portfolio. Use ONLY the following context to answer:\n\n${relevantContext}\n\nIf the context doesn't contain the answer, say you don't have that information. Be professional and concise.`
        },
        {
          role: "user",
          content: message
        }
      ],
      temperature: 0.7,
      max_tokens: 500,
    });

    return Response.json({ 
      response: completion.choices[0].message.content,
      sources: hits.map((hit: any) => ({
        text: hit.fields?.text,
        score: hit._score,
        section: hit.fields?.section
      }))
    });

  } catch (error: any) {
    console.error('Error:', error);
    return Response.json({ 
      error: error.message || 'Failed to get response' 
    }, { status: 500 });
  }
}
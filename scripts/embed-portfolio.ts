import { Pinecone } from '@pinecone-database/pinecone';
import * as dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

const pinecone = new Pinecone({
  apiKey: process.env.PINECONE_API_KEY!,
});

// Your structured portfolio data
const portfolioSections = [
  {
    id: 'intro',
    text: `My name is Bhargava Sharma Kandala. I am a computer science student specializing in AI/ML and web development.`
  },
  {
    id: 'skills-web',
    text: `Web Development Skills: React, Next.js, and Backend concepts. Proficient in JavaScript and TypeScript.`
  },
  {
    id: 'skills-ai',
    text: `AI/ML Skills: Machine Learning, AI agents, LangChain, and currently learning Python.`
  },
  {
    id: 'project-chatbot',
    text: `AI Portfolio Chatbot: Building a RAG-powered chatbot using Next.js, Groq, and Pinecone with integrated embeddings. Implements semantic search for contextual responses.`
  },
  {
    id: 'project-gesture',
    text: `Gesture Control Music System: Developed using OpenCV for hand gesture recognition to control music playback.`
  },
  {
    id: 'project-restaurant',
    text: `Restaurant Reservation System: Implemented using Data Structures and Algorithms for efficient table management.`
  },
  {
    id: 'goals',
    text: `Career Goals: Land an AI/ML internship in May 2026. Build production-ready AI applications. Eventually start my own AI product company.`
  },
  {
    id: 'education-aditya',
    text: `Education: Aditya University, Computer Science, 2023-2027. Expected graduation: 2027.`
  },
  {
    id: 'education-iit',
    text: `Additional Education: BSc in Data Science from IIT Madras (2024).`
  },
  {
    id: 'contact',
    text: `Contact: sreebhargava.kandala@gmail.com`
  }
];

async function embedPortfolio() {
  const index = pinecone.index(process.env.PINECONE_INDEX_NAME!);

  console.log(`Upserting ${portfolioSections.length} sections...`);

  // With integrated embeddings, you DON'T manually create embeddings
  // Just send the text directly
  const records = portfolioSections.map(section => ({
    id: section.id,
    text: section.text,
    section: section.id 
  }));

  console.log('Records to upsert:', JSON.stringify(records, null, 2));

  // Upsert using upsertRecords for integrated embeddings
  await index.namespace('portfolio').upsertRecords({ records });

  console.log('Done! Data upserted with integrated embeddings.');

  console.log('Done! Data upserted with integrated embeddings.');
}

embedPortfolio().catch(console.error);
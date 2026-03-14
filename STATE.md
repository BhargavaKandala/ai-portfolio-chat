# Project Status: AI Portfolio Chatbot

## Overview
A Next.js application that provides an AI Portfolio Assistant using Pinecone (integrated embeddings) and Groq (Llama-3.3-70b-versatile).

## Tech Stack
- **Framework:** Next.js 16 (app directory)
- **UI:** React 19, Tailwind CSS 4
- **AI:** Groq SDK, Pinecone Serverless (integrated embeddings)
- **Language:** TypeScript

## Current Progress
- Basic chat UI implemented and polished in `app/page.tsx`.
- RAG API route set up in `app/api/chat/route.ts`, now correctly using `searchRecords` for integrated embeddings.
- Data ingestion script in `scripts/embed-portfolio.ts` updated and successfully executed.
- Portfolio data synced to Pinecone (10 sections).
- UI now displays sources/references for each answer.
- Added loading animations and clear-chat functionality.
- Added "copy to clipboard" for assistant responses.
- Added SEO metadata (title, description, keywords).

## To-Do
- [ ] Add more detailed portfolio sections (Work Experience, Certifications).
- [ ] Add a dark/light mode toggle (though dark is currently default).
- [ ] Consider adding a "suggested questions" sidebar.
- [ ] Implement a simple "Copied!" notification for the copy button.

## Issues/Notes
- **Pinecone SDK v7:** Integrated embeddings (Serverless with inference) require using `upsertRecords` and `searchRecords` instead of `upsert` and `query`.
- **Integrated Embeddings:** Data must be flattened (text at root) for Pinecone to pick it up for embedding.
- Verified that `searchRecords` returns `result.hits` where each hit has `fields` and `_score`.

# User Acceptance Testing - Phase 1: Core AI Portfolio Chatbot

## Features Verified
1. **RAG Pipeline (Pinecone + Groq)**
2. **UI: Assistant Chat Interface**
3. **UI: Clear Chat Functionality**
4. **UI: Copy to Clipboard Functionality**
5. **SEO: Metadata Implementation**

## Test Cases

| ID | Feature | Test Step | Expected Result | Status |
|----|---------|-----------|-----------------|--------|
| TC1 | RAG Accuracy | Ask "What is Bhargava's education?" | Mentions Aditya University (2023-2027) and BSc in Data Science from IIT Madras (2024). | Pending |
| TC2 | Sources Display | Check if source chips appear after TC1. | At least one source chip showing `education-aditya` or `education-iit` appears. | Pending |
| TC3 | Clear Chat | Click "Clear Chat" button. | Chat messages are cleared and suggested questions reappear. | Pending |
| TC4 | Copy to Clipboard | Hover over an assistant response and click the copy icon. | The response text is copied to the system clipboard. | Pending |
| TC5 | SEO Metadata | Inspect `app/layout.tsx`. | Contains title "Bhargava Sharma Kandala | AI Portfolio Assistant" and relevant description/keywords. | Passed |

---

## Session Log
- **Session Started:** 2026-03-14
- **TC5 Automated Check:** Verified `app/layout.tsx` implementation. Status: **PASSED**.

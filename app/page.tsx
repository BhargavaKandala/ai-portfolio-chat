'use client';

import { useState, useRef, useEffect } from 'react';

export default function Home() {
  const [messages, setMessages] = useState<{role: string, content: string, sources?: any[]}>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage }),
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to get response');
      }
      
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: data.response,
        sources: data.sources 
      }]);
    } catch (error: any) {
      setMessages(prev => [...prev, { role: 'assistant', content: `Error: ${error.message || 'Could not get response'}` }]);
    }

    setLoading(false);
  };

  const clearChat = () => {
    setMessages([]);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    // Optionally add a temporary "Copied!" state
  };

  return (
    <main className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-3xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
              AI Portfolio Assistant
            </h1>
            <p className="text-gray-400">Ask me anything about Bhargava's background</p>
          </div>
          {messages.length > 0 && (
            <button 
              onClick={clearChat}
              className="text-xs bg-gray-800 hover:bg-gray-700 text-gray-400 px-3 py-1 rounded transition border border-gray-700"
            >
              Clear Chat
            </button>
          )}
        </div>

        <div className="bg-gray-800 rounded-xl p-6 mb-4 h-[550px] overflow-y-auto shadow-2xl border border-gray-700/50">
          {messages.length === 0 && (
            <div className="text-center mt-20">
              <p className="text-gray-500 mb-4">Start by asking something like:</p>
              <div className="flex flex-wrap justify-center gap-2">
                {["What are your skills?", "Tell me about your projects", "What are your career goals?"].map(q => (
                  <button 
                    key={q}
                    onClick={() => { setInput(q); }}
                    className="bg-gray-700 hover:bg-gray-600 px-3 py-1 rounded-full text-sm text-blue-300 transition"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}
          
          {messages.map((msg, idx) => (
            <div key={idx} className={`mb-6 ${msg.role === 'user' ? 'ml-12' : 'mr-12'}`}>
              <div className={`p-4 rounded-lg relative group ${msg.role === 'user' ? 'bg-blue-900/50 border border-blue-800' : 'bg-gray-700/50 border border-gray-600'}`}>
                <div className="flex justify-between items-start">
                  <strong>{msg.role === 'user' ? 'You' : 'Assistant'}</strong>
                  {msg.role === 'assistant' && (
                    <button 
                      onClick={() => copyToClipboard(msg.content)}
                      className="opacity-0 group-hover:opacity-100 p-1 hover:bg-gray-600 rounded transition text-xs text-gray-400"
                      title="Copy to clipboard"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                      </svg>
                    </button>
                  )}
                </div>
                <div className="mt-1 leading-relaxed whitespace-pre-wrap">{msg.content}</div>
              </div>
              
              {msg.sources && msg.sources.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-2">
                  <span className="text-xs text-gray-500 self-center">Sources:</span>
                  {msg.sources.map((source, sIdx) => (
                    <div 
                      key={sIdx} 
                      title={source.text}
                      className="text-[10px] bg-gray-800 text-gray-400 px-2 py-1 rounded border border-gray-700 cursor-help"
                    >
                      {source.section || `ref-${sIdx}`}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2 text-gray-500 italic mb-6">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce delay-100"></div>
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce delay-200"></div>
              <span>Assistant is thinking...</span>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="flex gap-3 bg-gray-800 p-2 rounded-xl border border-gray-700 focus-within:ring-2 focus-within:ring-blue-500/50 shadow-lg">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="Ask a question about Bhargava..."
            className="flex-1 bg-transparent px-4 py-2 focus:outline-none placeholder-gray-500"
            disabled={loading}
          />
          <button
            onClick={sendMessage}
            disabled={loading || !input.trim()}
            className="bg-blue-600 hover:bg-blue-500 disabled:bg-gray-700 disabled:text-gray-500 px-6 py-2 rounded-lg font-semibold transition-all duration-200 shadow-md flex items-center gap-2"
          >
            {loading ? 'Sending...' : 'Send'}
          </button>
        </div>
      </div>
    </main>
  );
}
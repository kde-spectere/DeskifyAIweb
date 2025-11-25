import React, { useState } from 'react';

// Simple Ollama-based floating chat widget (replaces prior ChatGPT behavior)
// Requirements:
// - Ollama running locally (default: http://localhost:11434)
// - A chat-capable model pulled in Ollama, e.g. `ollama pull llama3.1`

const OLLAMA_API_URL = 'http://localhost:11434/api/chat';
const OLLAMA_MODEL = 'llama3.1'; // Change this to any model you have in Ollama

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export const ChatGPTWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSend = async () => {
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;

    const userMessage: ChatMessage = { role: 'user', content: trimmed };
    const history = [...messages, userMessage];

    setMessages(history);
    setInput('');
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(OLLAMA_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: OLLAMA_MODEL,
          messages: history.map((m) => ({ role: m.role, content: m.content })),
          stream: false,
        }),
      });

      if (!response.ok) {
        const text = await response.text();
        throw new Error(`Ollama error ${response.status}: ${text}`);
      }

      const data = await response.json();
      const content: string = data?.message?.content ?? '';

      const assistantMessage: ChatMessage = {
        role: 'assistant',
        content: content || '[No response from Ollama]',
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err: any) {
      console.error('Ollama request failed', err);
      setError(
        'Could not reach Ollama. Make sure Ollama is running on your machine and the model is pulled.',
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown: React.KeyboardEventHandler<HTMLTextAreaElement> = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!isOpen) {
    return (
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 z-40 rounded-full bg-emerald-500 px-4 py-3 text-sm font-medium text-white shadow-lg hover:bg-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2"
      >
        Open Ollama Assistant
      </button>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 z-40 flex w-full max-w-sm flex-col overflow-hidden rounded-xl bg-white shadow-2xl dark:bg-gray-900 border border-gray-200 dark:border-gray-700">
      <div className="flex items-center justify-between bg-emerald-500 px-3 py-2 text-xs font-semibold text-white">
        <span>Ollama Assistant</span>
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          className="rounded px-1 text-white/80 hover:bg-emerald-600 hover:text-white"
        >
          ✕
        </button>
      </div>

      <div className="flex max-h-72 flex-col gap-2 overflow-y-auto px-3 py-2 text-xs">
        {messages.length === 0 && (
          <div className="text-[11px] text-gray-500 dark:text-gray-400">
            Ask any question about your tickets, messaging, or school helpdesk tasks.
          </div>
        )}
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={
              m.role === 'user'
                ? 'ml-auto max-w-[80%] rounded-lg bg-emerald-500 px-2 py-1 text-[11px] text-white'
                : 'mr-auto max-w-[80%] rounded-lg bg-gray-100 px-2 py-1 text-[11px] text-gray-900 dark:bg-gray-800 dark:text-gray-100'
            }
          >
            {m.content}
          </div>
        ))}
        {error && (
          <div className="mt-1 rounded bg-red-50 px-2 py-1 text-[11px] text-red-600 dark:bg-red-900/40 dark:text-red-300">
            {error}
          </div>
        )}
      </div>

      <div className="border-t border-gray-200 bg-gray-50 px-3 py-2 dark:border-gray-700 dark:bg-gray-900/60">
        <textarea
          className="mb-1 h-16 w-full resize-none rounded-md border border-gray-300 bg-white px-2 py-1 text-xs text-gray-900 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-400 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
          placeholder="Ask Ollama... (Enter to send, Shift+Enter for new line)"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button
          type="button"
          onClick={handleSend}
          disabled={isLoading || !input.trim()}
          className="ml-auto block rounded bg-emerald-500 px-3 py-1 text-xs font-medium text-white hover:bg-emerald-600 disabled:cursor-not-allowed disabled:bg-emerald-400"
        >
          {isLoading ? 'Thinking...' : 'Send'}
        </button>
      </div>
    </div>
  );
};

export default ChatGPTWidget;

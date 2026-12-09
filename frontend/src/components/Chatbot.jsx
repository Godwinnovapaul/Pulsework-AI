import { useEffect, useRef, useState } from "react";
import { Send } from "lucide-react";

const BASE_URL =
  import.meta.env.VITE_API_URL || "https://pulsework-ai-uign.onrender.com";
const API_URL = `${BASE_URL}/api/ai/ask`;

function Chatbot() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const endOfMessagesRef = useRef(null);

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async (event) => {
    event.preventDefault();
    const userQuestion = question.trim();

    if (!userQuestion || loading) return;

    setMessages((current) => [...current, { role: "user", text: userQuestion }]);
    setQuestion("");
    setLoading(true);

    try {
      const token = localStorage.getItem("token");
      const headers = { "Content-Type": "application/json" };

      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }

      const response = await fetch(API_URL, {
        method: "POST",
        headers,
        credentials: "include",
        body: JSON.stringify({ question: userQuestion }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || `Request failed (${response.status})`);
      }

      const answer = typeof data.answer === "string" ? data.answer.trim() : "";
      if (!answer) {
        throw new Error("The assistant returned an empty answer. Please try again.");
      }

      setMessages((current) => [...current, { role: "assistant", text: answer }]);
    } catch (error) {
      setMessages((current) => [
        ...current,
        {
          role: "error",
          text: error.message || "Unable to reach the assistant. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto flex h-[calc(100vh-8rem)] min-h-[440px] max-w-4xl flex-col p-4 sm:p-6">
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <header className="bg-blue-600 px-5 py-4 text-white">
          <h1 className="font-semibold">GEMINI CHATBOT</h1>
        </header>

        <div
          className="flex-1 space-y-4 overflow-y-auto bg-white p-4 sm:p-6"
          aria-live="polite"
          aria-label="Chat messages"
        >
          {messages.map((message, index) => {
            const isUser = message.role === "user";
            const isError = message.role === "error";

            return (
              <div
                key={`${message.role}-${index}`}
                className={`flex ${isUser ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    isUser
                      ? "rounded-br-md bg-blue-600 text-white"
                      : isError
                        ? "rounded-bl-md border border-red-200 bg-red-50 text-red-700"
                        : "rounded-bl-md border border-slate-200 bg-white text-slate-800"
                  }`}
                >
                  <p className="mb-1 text-xs font-medium opacity-70">
                    {isUser ? "You" : isError ? "Notice" : "Assistant"}
                  </p>
                  <p className="whitespace-pre-wrap break-words">{message.text}</p>
                </div>
              </div>
            );
          })}

          {loading && (
            <div className="flex justify-start">
              <div
                className="rounded-2xl rounded-bl-md border border-slate-200 bg-white px-4 py-3 text-sm text-slate-500"
                role="status"
              >
                Thinking…
              </div>
            </div>
          )}
          <div ref={endOfMessagesRef} />
        </div>

        <form onSubmit={sendMessage} className="flex gap-3 border-t border-slate-200 bg-white p-4">
          <label className="sr-only" htmlFor="chat-question">
            Your message
          </label>
          <input
            id="chat-question"
            type="text"
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder="Type your question..."
            autoComplete="off"
            className="min-w-0 flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
          />
          <button
            type="submit"
            disabled={loading || !question.trim()}
            aria-label="Send message"
            className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            <Send aria-hidden="true" size={16} />
            <span className="hidden sm:inline">Send</span>
          </button>
        </form>
      </div>
    </section>
  );
}

export default Chatbot;

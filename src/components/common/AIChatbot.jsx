"use client";
import { serverRequest } from "@/lib/serverActionClient";
import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { MessageSquare, X, Send, Bot, BookOpen } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function AIChatbot() {
  const { t, dir } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [chatHistory, setChatHistory] = useState([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef(null);

  const welcomeMessage = { role: "assistant", content: t("widgets.aiWelcome") };
  const messages = [welcomeMessage, ...chatHistory];

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory.length, isOpen]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg = { role: "user", content: input };
    const nextHistory = [...chatHistory, userMsg];
    setChatHistory(nextHistory);
    setInput("");
    setIsLoading(true);

    try {
      const response = await serverRequest("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [welcomeMessage, ...nextHistory] }),
      });

      const data = await response.json();
      if (data.content) {
        setChatHistory((prev) => [
          ...prev,
          { role: "assistant", content: data.content },
        ]);
      }
    } catch {
      setChatHistory((prev) => [
        ...prev,
        { role: "assistant", content: t("widgets.aiError") },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={t("widgets.aiOpenAria")}
        className="fixed bottom-35 md:bottom-21 right-2 z-50 bg-emerald-700 hover:bg-emerald-800 text-white p-3.5 rounded-full shadow-[0_4px_20px_rgba(4,120,87,0.3)] hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center group print:hidden cursor-pointer"
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <MessageSquare className="w-6 h-6 group-hover:rotate-12 transition-transform" />
        )}
        {!isOpen && (
          <span className="absolute -top-2 -left-1 bg-amber-500 text-white text-[9px] px-1.5 py-0.5 rounded-full font-bold">
            AI
          </span>
        )}
      </button>

      {isOpen && (
        <div
          dir={dir}
          className="fixed bottom-36 left-4 right-4 sm:right-auto sm:w-96 z-50 bg-gradient-to-b from-white to-surface-tint rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.12)] border border-emerald-600/10 overflow-hidden flex flex-col h-[450px] sm:h-[500px] print:hidden"
        >
          <div className="bg-brand-gradient text-white p-4 flex justify-between items-center shadow-md">
            <div className="flex items-center gap-2.5">
              <div className="bg-emerald-600/40 p-2 rounded-xl border border-white/10">
                <Bot className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <h4 className="font-bold text-sm tracking-wide">
                  {t("widgets.aiTitle")}
                </h4>
                <p className="text-[10px] text-emerald-200/90 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />{" "}
                  {t("widgets.aiStatus")}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label={t("common.close")}
              className="text-emerald-100 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-surface-subtle">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl p-3 text-xs leading-relaxed shadow-xs ${
                    msg.role === "user"
                      ? "bg-emerald-700 text-white rounded-bl-none"
                      : "bg-white text-gray-800 border border-emerald-600/5 rounded-br-none"
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-emerald-600/5 rounded-2xl rounded-br-none p-3 text-xs text-gray-400 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full animate-bounce [animation-delay:-0.3s]" />
                  <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full animate-bounce [animation-delay:-0.15s]" />
                  <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full animate-bounce" />
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          <div className="px-3 py-1.5 bg-emerald-50/90 border-t border-emerald-100 flex items-center justify-between text-[11px]">
            <span className="text-emerald-800 font-medium">
              {t("widgets.aiFatwaPrompt")}
            </span>
            <Link
              href="/fatwa"
              onClick={() => setIsOpen(false)}
              className="inline-flex items-center gap-1 font-bold text-emerald-700 hover:text-emerald-900 underline"
            >
              <BookOpen className="w-3 h-3" />
              <span>{t("widgets.aiFatwaLink")}</span>
            </Link>
          </div>

          <form
            onSubmit={handleSend}
            className="p-3 bg-white border-t border-emerald-100 flex gap-2 items-center"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t("widgets.aiPlaceholder")}
              className="flex-1 bg-emerald-50/40 border border-emerald-600/10 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-emerald-600 focus:bg-white transition-all text-gray-800"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              aria-label={t("widgets.aiSend")}
              className="bg-emerald-700 hover:bg-emerald-800 disabled:bg-gray-200 text-white disabled:text-gray-400 p-2.5 rounded-xl transition-all active:scale-95 flex items-center justify-center shadow-sm cursor-pointer"
            >
              <Send className="w-4 h-4 rtl:rotate-180" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}

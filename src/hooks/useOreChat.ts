"use client";

import { useState, useEffect, useCallback } from "react";

export interface ChatMessage {
  id: string;
  sender: "ai" | "user";
  text: string;
  timestamp: string;
  category?: string;
}

export interface OreChatSession {
  id: string;
  title: string;
  topic: "conversation" | "grammar" | "lore";
  createdAt: string;
  updatedAt: string;
  messages: ChatMessage[];
}

const STORAGE_KEY = "zabbot_ore_chat_sessions";
const ACTIVE_SESSION_KEY = "zabbot_ore_active_session_id";

const DEFAULT_GREETING_MESSAGE: ChatMessage = {
  id: "init-1",
  sender: "ai",
  text: "Ẹ kàábọ̀! (Welcome!) I am Ọ̀rẹ́, your AI Yorùbá Language Tutor. How can I guide your learning journey today?",
  timestamp: "Just now",
  category: "Greeting",
};

export function useOreChat() {
  const [sessions, setSessions] = useState<OreChatSession[]>([]);
  const [activeSessionId, setActiveSessionId] = useState<string>("");
  const [selectedTopic, setSelectedTopic] = useState<
    "conversation" | "grammar" | "lore"
  >("conversation");
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStatusText, setLoadingStatusText] = useState("");
  const [isHydrated, setIsHydrated] = useState(false);

  // Initialize from LocalStorage
  useEffect(() => {
    try {
      const storedSessionsJson = localStorage.getItem(STORAGE_KEY);
      const storedActiveId = localStorage.getItem(ACTIVE_SESSION_KEY);

      if (storedSessionsJson) {
        const parsedSessions: OreChatSession[] = JSON.parse(storedSessionsJson);
        if (Array.isArray(parsedSessions) && parsedSessions.length > 0) {
          setSessions(parsedSessions);
          const validActiveId =
            storedActiveId && parsedSessions.some((s) => s.id === storedActiveId)
              ? storedActiveId
              : parsedSessions[0].id;
          setActiveSessionId(validActiveId);
          
          const currentSess = parsedSessions.find((s) => s.id === validActiveId);
          if (currentSess) {
            setSelectedTopic(currentSess.topic || "conversation");
          }
          setIsHydrated(true);
          return;
        }
      }

      // Default initial session if none saved
      const defaultSession: OreChatSession = {
        id: `session-${Date.now()}`,
        title: "Initial Conversation",
        topic: "conversation",
        createdAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        updatedAt: new Date().toISOString(),
        messages: [DEFAULT_GREETING_MESSAGE],
      };

      setSessions([defaultSession]);
      setActiveSessionId(defaultSession.id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify([defaultSession]));
      localStorage.setItem(ACTIVE_SESSION_KEY, defaultSession.id);
    } catch (err) {
      console.warn("Failed to load chat sessions from localStorage:", err);
    } finally {
      setIsHydrated(true);
    }
  }, []);

  // Save sessions to LocalStorage on update
  useEffect(() => {
    if (!isHydrated || sessions.length === 0) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
      if (activeSessionId) {
        localStorage.setItem(ACTIVE_SESSION_KEY, activeSessionId);
      }
    } catch (err) {
      console.warn("Failed to persist sessions to localStorage:", err);
    }
  }, [sessions, activeSessionId, isHydrated]);

  // Current active session
  const activeSession = sessions.find((s) => s.id === activeSessionId) || sessions[0];
  const messages = activeSession ? activeSession.messages : [DEFAULT_GREETING_MESSAGE];

  // Create a new Chat session
  const createNewSession = useCallback(
    (topicOverride?: "conversation" | "grammar" | "lore") => {
      const topicToUse = topicOverride || selectedTopic;
      const topicLabels = {
        conversation: "Conversational Practice",
        grammar: "Grammar & Tones",
        lore: "Òwe Cultural Lore",
      };

      const newSess: OreChatSession = {
        id: `session-${Date.now()}`,
        title: `New ${topicLabels[topicToUse]} Session`,
        topic: topicToUse,
        createdAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        updatedAt: new Date().toISOString(),
        messages: [
          {
            id: `init-${Date.now()}`,
            sender: "ai",
            text: `Ẹ kàábọ̀! I am Ọ̀rẹ́. Ready for a new ${topicLabels[topicToUse]} session! Ask me anything about Yorùbá.`,
            timestamp: "Just now",
            category: topicToUse,
          },
        ],
      };

      setSessions((prev) => [newSess, ...prev]);
      setActiveSessionId(newSess.id);
      setSelectedTopic(topicToUse);
    },
    [selectedTopic]
  );

  // Switch Active Session
  const selectSession = useCallback((id: string) => {
    const target = sessions.find((s) => s.id === id);
    if (target) {
      setActiveSessionId(id);
      setSelectedTopic(target.topic || "conversation");
    }
  }, [sessions]);

  // Delete a Chat Session
  const deleteSession = useCallback(
    (id: string) => {
      setSessions((prev) => {
        const filtered = prev.filter((s) => s.id !== id);
        if (filtered.length === 0) {
          const freshSess: OreChatSession = {
            id: `session-${Date.now()}`,
            title: "Conversational Practice",
            topic: "conversation",
            createdAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
            updatedAt: new Date().toISOString(),
            messages: [DEFAULT_GREETING_MESSAGE],
          };
          setActiveSessionId(freshSess.id);
          return [freshSess];
        } else if (activeSessionId === id) {
          setActiveSessionId(filtered[0].id);
        }
        return filtered;
      });
    },
    [activeSessionId]
  );

  // Send message
  const sendMessage = useCallback(
    async (textToSend: string) => {
      if (!textToSend.trim() || isLoading || !activeSession) return;

      const userMsg: ChatMessage = {
        id: `user-${Date.now()}`,
        sender: "user",
        text: textToSend,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      // Descriptive loading text based on selected topic
      const topicDescriptions = {
        conversation: "Ọ̀rẹ́ is listening & parsing Yorùbá speech nuances...",
        grammar: "Ọ̀rẹ́ is analyzing tone marks (High ´, Mid, Low `)...",
        lore: "Ọ̀rẹ́ is retrieving Yorùbá heritage proverbs & Òwe lore...",
      };
      setLoadingStatusText(topicDescriptions[selectedTopic] || "Ọ̀rẹ́ is formulating Yorùbá response...");
      setIsLoading(true);

      // Append user message immediately
      setSessions((prevSessions) =>
        prevSessions.map((sess) => {
          if (sess.id !== activeSession.id) return sess;

          // Update title if it's default/new
          let updatedTitle = sess.title;
          if (sess.title.startsWith("New ") || sess.title === "Initial Conversation" || sess.messages.length <= 1) {
            updatedTitle = textToSend.slice(0, 26) + (textToSend.length > 26 ? "..." : "");
          }

          return {
            ...sess,
            title: updatedTitle,
            topic: selectedTopic,
            updatedAt: new Date().toISOString(),
            messages: [...sess.messages, userMsg],
          };
        })
      );

      try {
        const res = await fetch("/api/ai/ore", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userPrompt: textToSend,
            messages: activeSession.messages,
            topic: selectedTopic,
          }),
        });

        const data = await res.json();
        const aiReply =
          data.reply ||
          "Ẹ ṣeún ti e fi kọ wọle! I am processing your Yorùbá practice query.";

        const aiMsg: ChatMessage = {
          id: `ai-${Date.now()}`,
          sender: "ai",
          text: aiReply,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          category: selectedTopic,
        };

        setSessions((prevSessions) =>
          prevSessions.map((sess) => {
            if (sess.id !== activeSession.id) return sess;
            return {
              ...sess,
              updatedAt: new Date().toISOString(),
              messages: [...sess.messages, aiMsg],
            };
          })
        );
      } catch (err) {
        console.error("Chat API error:", err);
        const fallbackMsg: ChatMessage = {
          id: `ai-err-${Date.now()}`,
          sender: "ai",
          text: "Ẹ kú áárọ̀! I encountered a transient network note, but let's keep practicing! Ask me about Yorùbá tones or greetings.",
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        };

        setSessions((prevSessions) =>
          prevSessions.map((sess) => {
            if (sess.id !== activeSession.id) return sess;
            return {
              ...sess,
              messages: [...sess.messages, fallbackMsg],
            };
          })
        );
      } finally {
        setIsLoading(false);
      }
    },
    [activeSession, isLoading, selectedTopic]
  );

  // Clear current active chat messages
  const clearCurrentSession = useCallback(() => {
    if (!activeSession) return;
    setSessions((prev) =>
      prev.map((s) => (s.id === activeSession.id ? { ...s, messages: [DEFAULT_GREETING_MESSAGE] } : s))
    );
  }, [activeSession]);

  return {
    sessions,
    activeSessionId,
    activeSession,
    messages,
    isLoading,
    loadingStatusText,
    selectedTopic,
    setSelectedTopic,
    createNewSession,
    selectSession,
    deleteSession,
    sendMessage,
    clearCurrentSession,
    isHydrated,
  };
}

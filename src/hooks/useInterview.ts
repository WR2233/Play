"use client";

import { useState, useCallback, useRef } from "react";
import type {
  Message,
  InterviewPhase,
  ChatResponse,
  EvaluateResponse,
  EvaluationResult,
} from "@/lib/types";

interface UseInterviewReturn {
  phase: InterviewPhase;
  messages: Message[];
  questionCount: number;
  isLoading: boolean;
  evaluation: EvaluationResult | null;
  startInterview: () => Promise<string>;
  sendAnswer: (answer: string) => Promise<string | null>;
  evaluate: () => Promise<void>;
}

async function apiCall(body: Record<string, unknown>) {
  const res = await fetch("/api/interview", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error("API error");
  return res.json();
}

export function useInterview(): UseInterviewReturn {
  const [phase, setPhase] = useState<InterviewPhase>("idle");
  const [messages, setMessages] = useState<Message[]>([]);
  const [questionCount, setQuestionCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [evaluation, setEvaluation] = useState<EvaluationResult | null>(null);

  // Use refs to avoid stale closures and keep callbacks stable
  const messagesRef = useRef(messages);
  messagesRef.current = messages;
  const questionCountRef = useRef(questionCount);
  questionCountRef.current = questionCount;

  const startInterview = useCallback(async (): Promise<string> => {
    setPhase("greeting");
    setIsLoading(true);
    setMessages([]);
    setQuestionCount(1);

    try {
      const data: ChatResponse = await apiCall({
        action: "chat",
        messages: [],
        questionCount: 1,
      });

      const aiMsg: Message = {
        role: "interviewer",
        content: data.reply,
        timestamp: Date.now(),
      };
      setMessages([aiMsg]);
      messagesRef.current = [aiMsg];
      setPhase("questioning");
      return data.reply;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const sendAnswer = useCallback(
    async (answer: string): Promise<string | null> => {
      const userMsg: Message = {
        role: "user",
        content: answer,
        timestamp: Date.now(),
      };

      const updatedMessages = [...messagesRef.current, userMsg];
      setMessages(updatedMessages);
      messagesRef.current = updatedMessages;
      setIsLoading(true);

      try {
        const newCount = questionCountRef.current + 1;
        const data: ChatResponse = await apiCall({
          action: "chat",
          messages: updatedMessages,
          questionCount: newCount,
        });

        const aiMsg: Message = {
          role: "interviewer",
          content: data.reply,
          timestamp: Date.now(),
        };
        const allMessages = [...updatedMessages, aiMsg];
        setMessages(allMessages);
        messagesRef.current = allMessages;
        setQuestionCount(newCount);
        questionCountRef.current = newCount;

        if (data.shouldEnd) {
          setPhase("closing");
          return data.reply;
        }

        return data.reply;
      } finally {
        setIsLoading(false);
      }
    },
    [] // stable - uses refs instead of state
  );

  const evaluate = useCallback(async () => {
    setIsLoading(true);
    try {
      const data: EvaluateResponse = await apiCall({
        action: "evaluate",
        messages: messagesRef.current,
      });
      setEvaluation(data.evaluation);
      setPhase("finished");
    } finally {
      setIsLoading(false);
    }
  }, []); // stable - uses ref

  return {
    phase,
    messages,
    questionCount,
    isLoading,
    evaluation,
    startInterview,
    sendAnswer,
    evaluate,
  };
}

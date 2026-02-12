"use client";

import { useState, useCallback, useRef, useEffect } from "react";

interface UseSpeechSynthesisReturn {
  isSpeaking: boolean;
  speak: (text: string) => Promise<void>;
  cancel: () => void;
}

export function useSpeechSynthesis(): UseSpeechSynthesisReturn {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const resolveRef = useRef<(() => void) | null>(null);
  const voiceRef = useRef<SpeechSynthesisVoice | null>(null);

  useEffect(() => {
    function pickVoice() {
      const voices = speechSynthesis.getVoices();
      voiceRef.current =
        voices.find((v) => v.lang === "ja-JP" && v.name.includes("Google")) ??
        voices.find((v) => v.lang === "ja-JP") ??
        null;
    }
    pickVoice();
    speechSynthesis.addEventListener("voiceschanged", pickVoice);
    return () => speechSynthesis.removeEventListener("voiceschanged", pickVoice);
  }, []);

  const speak = useCallback((text: string): Promise<void> => {
    return new Promise((resolve) => {
      speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "ja-JP";
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      if (voiceRef.current) {
        utterance.voice = voiceRef.current;
      }
      resolveRef.current = resolve;

      utterance.onend = () => {
        setIsSpeaking(false);
        resolve();
        resolveRef.current = null;
      };
      utterance.onerror = () => {
        setIsSpeaking(false);
        resolve();
        resolveRef.current = null;
      };

      setIsSpeaking(true);
      speechSynthesis.speak(utterance);
    });
  }, []);

  const cancel = useCallback(() => {
    speechSynthesis.cancel();
    setIsSpeaking(false);
    if (resolveRef.current) {
      resolveRef.current();
      resolveRef.current = null;
    }
  }, []);

  return { isSpeaking, speak, cancel };
}

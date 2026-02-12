"use client";

import { useEffect, useCallback, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { InterviewerAvatar } from "@/components/InterviewerAvatar";
import { MicrophoneButton } from "@/components/MicrophoneButton";
import { ChatHistory } from "@/components/ChatHistory";
import { useSpeechRecognition } from "@/hooks/useSpeechRecognition";
import { useSpeechSynthesis } from "@/hooks/useSpeechSynthesis";
import { useInterview } from "@/hooks/useInterview";

export default function InterviewPage() {
  const router = useRouter();
  const {
    phase,
    messages,
    questionCount,
    isLoading,
    evaluation,
    startInterview,
    sendAnswer,
    evaluate,
  } = useInterview();
  const { isListening, isSupported, startListening, stopListening } =
    useSpeechRecognition();
  const { isSpeaking, speak } = useSpeechSynthesis();
  const [started, setStarted] = useState(false);
  const [textInput, setTextInput] = useState("");
  const [sending, setSending] = useState(false);
  const evaluatingRef = useRef(false);

  // Start interview on mount
  useEffect(() => {
    if (started) return;
    setStarted(true);
    (async () => {
      const greeting = await startInterview();
      await speak(greeting);
    })();
  }, [started, startInterview, speak]);

  // Navigate to results when evaluation is ready
  useEffect(() => {
    if (phase === "finished" && evaluation) {
      sessionStorage.setItem("evaluation", JSON.stringify(evaluation));
      router.push("/results");
    }
  }, [phase, evaluation, router]);

  // When closing phase, trigger evaluation
  useEffect(() => {
    if (phase === "closing" && !evaluatingRef.current) {
      evaluatingRef.current = true;
      evaluate();
    }
  }, [phase, evaluate]);

  // Stop recording → get transcript → send → speak reply
  const handleStopListening = useCallback(async () => {
    const transcript = await stopListening();
    if (!transcript.trim()) return;

    setSending(true);
    try {
      const reply = await sendAnswer(transcript);
      if (reply) {
        await speak(reply);
      }
    } finally {
      setSending(false);
    }
  }, [stopListening, sendAnswer, speak]);

  const handleTextSubmit = useCallback(async () => {
    if (!textInput.trim() || isLoading || isSpeaking || sending) return;
    const answer = textInput.trim();
    setTextInput("");
    setSending(true);
    try {
      const reply = await sendAnswer(answer);
      if (reply) {
        await speak(reply);
      }
    } finally {
      setSending(false);
    }
  }, [textInput, isLoading, isSpeaking, sending, sendAnswer, speak]);

  const busy = isLoading || isSpeaking || sending;
  const micDisabled = busy || phase === "closing" || phase === "finished";

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b px-4 py-3 flex items-center justify-between">
        <h1 className="text-lg font-semibold text-gray-800">AI面接</h1>
        <span className="text-sm text-gray-500">質問 {questionCount}</span>
      </header>

      {/* Browser warning */}
      {!isSupported && (
        <div className="bg-yellow-50 border-b border-yellow-200 px-4 py-2 text-sm text-yellow-800">
          お使いのブラウザは音声認識に対応していません。Chrome または Edge をお使いください。テキスト入力で回答できます。
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col max-w-2xl mx-auto w-full">
        {/* Avatar */}
        <div className="py-6 flex justify-center">
          <InterviewerAvatar isSpeaking={isSpeaking} />
        </div>

        {/* Chat */}
        <div className="flex-1 border-t bg-white flex flex-col min-h-0">
          <ChatHistory messages={messages} />

          {/* Loading indicator */}
          {busy && (
            <div className="px-4 py-2 text-sm text-gray-500 animate-pulse">
              {sending || isLoading ? "AI が考えています..." : "AI が話しています..."}
            </div>
          )}
        </div>

        {/* Input area */}
        <div className="bg-white border-t p-4 space-y-3">
          {/* Mic */}
          <div className="flex justify-center">
            {isSupported && (
              <MicrophoneButton
                isListening={isListening}
                disabled={micDisabled}
                onStart={startListening}
                onStop={handleStopListening}
              />
            )}
          </div>

          {isListening && (
            <p className="text-center text-sm text-red-500 animate-pulse">
              録音中... 話し終わったらボタンを押してください
            </p>
          )}

          {/* Text fallback */}
          <div className="flex gap-2">
            <input
              type="text"
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleTextSubmit()}
              placeholder="テキストで回答することもできます..."
              disabled={micDisabled}
              className="flex-1 border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
            />
            <button
              onClick={handleTextSubmit}
              disabled={micDisabled || !textInput.trim()}
              className="px-4 py-2 bg-blue-500 text-white text-sm rounded-lg hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              送信
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

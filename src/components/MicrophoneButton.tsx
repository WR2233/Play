"use client";

interface MicrophoneButtonProps {
  isListening: boolean;
  disabled: boolean;
  onStart: () => void;
  onStop: () => void;
}

export function MicrophoneButton({
  isListening,
  disabled,
  onStart,
  onStop,
}: MicrophoneButtonProps) {
  return (
    <button
      onClick={isListening ? onStop : onStart}
      disabled={disabled}
      className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl transition-all duration-200 shadow-md ${
        disabled
          ? "bg-gray-300 text-gray-500 cursor-not-allowed"
          : isListening
          ? "bg-red-500 text-white animate-pulse hover:bg-red-600"
          : "bg-blue-500 text-white hover:bg-blue-600 hover:scale-105 active:scale-95"
      }`}
      aria-label={isListening ? "録音停止" : "録音開始"}
    >
      {isListening ? "⏹" : "🎤"}
    </button>
  );
}

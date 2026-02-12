"use client";

interface InterviewerAvatarProps {
  isSpeaking: boolean;
}

export function InterviewerAvatar({ isSpeaking }: InterviewerAvatarProps) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div
        className={`relative w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-4xl shadow-lg transition-all duration-300 ${
          isSpeaking ? "scale-110 ring-4 ring-blue-300 ring-opacity-60" : ""
        }`}
      >
        <span>👤</span>
        {isSpeaking && (
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 flex gap-1">
            <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce [animation-delay:0ms]" />
            <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce [animation-delay:150ms]" />
            <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce [animation-delay:300ms]" />
          </div>
        )}
      </div>
      <span className="text-sm font-medium text-gray-600">AI面接官</span>
    </div>
  );
}

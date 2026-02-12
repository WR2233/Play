"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FeedbackCard } from "@/components/FeedbackCard";
import type { EvaluationResult } from "@/lib/types";

export default function ResultsPage() {
  const router = useRouter();
  const [evaluation, setEvaluation] = useState<EvaluationResult | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem("evaluation");
    if (stored) {
      setEvaluation(JSON.parse(stored));
    }
  }, []);

  if (!evaluation) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center space-y-4">
          <p className="text-gray-600">評価データがありません。</p>
          <button
            onClick={() => router.push("/")}
            className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            トップに戻る
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b px-4 py-3">
        <h1 className="text-lg font-semibold text-gray-800 text-center">
          面接結果
        </h1>
      </header>

      <main className="max-w-lg mx-auto p-4 py-8">
        <FeedbackCard evaluation={evaluation} />

        <div className="mt-8 flex gap-3 justify-center">
          <button
            onClick={() => {
              sessionStorage.removeItem("evaluation");
              router.push("/interview");
            }}
            className="px-6 py-3 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition-colors"
          >
            もう一度面接する
          </button>
          <button
            onClick={() => {
              sessionStorage.removeItem("evaluation");
              router.push("/");
            }}
            className="px-6 py-3 bg-gray-200 text-gray-700 font-medium rounded-xl hover:bg-gray-300 transition-colors"
          >
            トップに戻る
          </button>
        </div>
      </main>
    </div>
  );
}

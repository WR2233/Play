import type { EvaluationResult } from "@/lib/types";

interface FeedbackCardProps {
  evaluation: EvaluationResult;
}

function ScoreBar({ score, max = 10 }: { score: number; max?: number }) {
  const pct = (score / max) * 100;
  const color =
    score >= 8 ? "bg-green-500" : score >= 6 ? "bg-blue-500" : score >= 4 ? "bg-yellow-500" : "bg-red-500";
  return (
    <div className="w-full bg-gray-200 rounded-full h-2.5">
      <div className={`h-2.5 rounded-full ${color}`} style={{ width: `${pct}%` }} />
    </div>
  );
}

export function FeedbackCard({ evaluation }: FeedbackCardProps) {
  return (
    <div className="space-y-6">
      {/* Overall Score */}
      <div className="text-center">
        <div className="text-6xl font-bold text-blue-600">
          {evaluation.overallScore}
          <span className="text-2xl text-gray-400">/10</span>
        </div>
        <p className="mt-2 text-gray-600">総合スコア</p>
      </div>

      {/* Categories */}
      <div className="space-y-3">
        {evaluation.categories.map((cat) => (
          <div key={cat.name}>
            <div className="flex justify-between text-sm mb-1">
              <span className="font-medium">{cat.name}</span>
              <span className="text-gray-500">{cat.score}/10</span>
            </div>
            <ScoreBar score={cat.score} />
            <p className="text-xs text-gray-500 mt-1">{cat.comment}</p>
          </div>
        ))}
      </div>

      {/* Strengths */}
      <div>
        <h3 className="font-semibold text-green-700 mb-2">💪 強み</h3>
        <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
          {evaluation.strengths.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ul>
      </div>

      {/* Improvements */}
      <div>
        <h3 className="font-semibold text-orange-600 mb-2">📈 改善ポイント</h3>
        <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
          {evaluation.improvements.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ul>
      </div>

      {/* Summary */}
      <div className="bg-gray-50 rounded-xl p-4">
        <h3 className="font-semibold text-gray-700 mb-2">📝 総合コメント</h3>
        <p className="text-sm text-gray-600 leading-relaxed">{evaluation.summary}</p>
      </div>
    </div>
  );
}

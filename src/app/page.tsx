import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="text-center space-y-8 px-4">
        <div className="space-y-4">
          <div className="text-6xl">🤖</div>
          <h1 className="text-4xl font-bold text-gray-800">AI面接デモ</h1>
          <p className="text-lg text-gray-600 max-w-md mx-auto">
            AIが面接官となり、あなたの面接練習をサポートします。
            音声で対話し、最後にフィードバックを受け取れます。
          </p>
        </div>

        <div className="space-y-3">
          <Link
            href="/interview"
            className="inline-block px-8 py-4 bg-blue-600 text-white text-lg font-semibold rounded-xl shadow-lg hover:bg-blue-700 hover:scale-105 transition-all duration-200"
          >
            面接を始める
          </Link>
          <p className="text-sm text-gray-500">
            ※ Chrome または Edge ブラウザを推奨します
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4 max-w-md mx-auto text-center">
          <div className="p-3 rounded-lg bg-white/60 backdrop-blur">
            <div className="text-2xl mb-1">🎤</div>
            <p className="text-xs text-gray-600">音声で回答</p>
          </div>
          <div className="p-3 rounded-lg bg-white/60 backdrop-blur">
            <div className="text-2xl mb-1">💬</div>
            <p className="text-xs text-gray-600">AIが質問</p>
          </div>
          <div className="p-3 rounded-lg bg-white/60 backdrop-blur">
            <div className="text-2xl mb-1">📊</div>
            <p className="text-xs text-gray-600">評価レポート</p>
          </div>
        </div>
      </div>
    </div>
  );
}

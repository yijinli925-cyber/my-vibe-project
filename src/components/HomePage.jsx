const quotes = [
  "每一个困难都是成长的机会，每一次情绪波动都是心灵的信号。",
  "你的感受很重要，允许自己有不完美的时刻，这本身就是一种勇气。",
  "情绪如潮水，来了就接纳，走了就放下，这是心灵的智慧。",
  "你不是一个人在战斗，每个人都会经历情绪的起伏，这是正常的。",
  "给自己一些时间，让心灵慢慢恢复平静，这不是软弱，而是智慧。",
];

export default function HomePage({ onStart }) {
  const quote = quotes[Math.floor(Math.random() * quotes.length)];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8">
      <div className="text-center max-w-md w-full">
        {/* Logo 区域 */}
        <div className="mb-6">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-r from-purple-400 to-indigo-500 shadow-lg mb-4">
            <span className="text-3xl">🌱</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold gradient-text leading-tight">
            Psychological Console
          </h1>
          <p className="text-lg text-purple-500/80 mt-2 font-medium tracking-wide">
            大学生的心理疗愈助手
          </p>
        </div>

        {/* 每日语录 */}
        <div className="bg-white/80 backdrop-blur rounded-2xl shadow-lg p-6 mb-8 border border-purple-100/50">
          <p className="text-xs text-purple-400 font-medium mb-2">✨ 每日情绪语录</p>
          <p className="text-gray-700 italic text-lg leading-relaxed">
            "{quote}"
          </p>
        </div>

        {/* 开始按钮 */}
        <button
          onClick={onStart}
          className="btn-primary text-lg py-4 px-10 w-full max-w-xs"
        >
          开始疏导 💬
        </button>

        <p className="mt-4 text-gray-400 text-sm">用心倾听你的内心声音</p>
      </div>
    </div>
  );
}
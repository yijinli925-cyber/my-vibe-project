import { useState } from 'react';

const styles = [
  { id: 'gentle',       title: '温柔倾听', description: '温暖陪伴，理解接纳',  icon: '🤗', bg: 'bg-pink-50' },
  { id: 'rational',     title: '理性引导', description: '客观分析，理性疏导',  icon: '🧠', bg: 'bg-blue-50' },
  { id: 'professional', title: '专业温和', description: '专业指导，温和关怀',  icon: '⚕️', bg: 'bg-emerald-50' },
];

export default function StyleSelectionPage({ onSelect }) {
  const [idx, setIdx] = useState(0);
  const current = styles[idx];

  return (
    <div className="min-h-screen px-4 py-8">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-8">
          <p className="text-sm text-purple-400 font-medium mb-1">Step 2</p>
          <h2 className="text-2xl font-bold text-gray-800">选择疏导风格</h2>
          <p className="text-gray-500 mt-1">我们提供不同的心理疏导方式</p>
        </div>

        {/* 卡片展示区 */}
        <div className={`${current.bg} rounded-2xl shadow-lg p-8 text-center transition-all duration-500 ease-in-out mb-8`}>
          <span className="text-6xl block mb-4">{current.icon}</span>
          <h3 className="text-xl font-bold text-gray-800 mb-2">{current.title}</h3>
          <p className="text-gray-600">{current.description}</p>
        </div>

        {/* 指示点 */}
        <div className="flex justify-center gap-2 mb-4">
          {styles.map((_, i) => (
            <div key={i} className={`w-2.5 h-2.5 rounded-full transition-all ${i === idx ? 'bg-purple-500 scale-125' : 'bg-gray-300'}`} />
          ))}
        </div>

        {/* 操作按钮 */}
        <div className="flex justify-between items-center mb-6">
          <button
            onClick={() => setIdx(Math.max(0, idx - 1))}
            disabled={idx === 0}
            className={`px-5 py-2 rounded-full font-medium transition-all ${
              idx === 0 ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white text-purple-600 border border-purple-200 hover:border-purple-400'
            }`}
          >
            ← 上一个
          </button>

          <button
            onClick={() => onSelect(current)}
            className="px-5 py-2 rounded-full font-medium bg-purple-500 text-white shadow-md hover:bg-purple-600 transition-all"
          >
            选择此风格 ✓
          </button>

          <button
            onClick={() => setIdx(Math.min(styles.length - 1, idx + 1))}
            disabled={idx === styles.length - 1}
            className={`px-5 py-2 rounded-full font-medium transition-all ${
              idx === styles.length - 1 ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white text-purple-600 border border-purple-200 hover:border-purple-400'
            }`}
          >
            下一个 →
          </button>
        </div>

        {/* 快速选择 */}
        <div className="flex justify-center gap-3">
          {styles.map((s, i) => (
            <button
              key={s.id}
              onClick={() => { setIdx(i); }}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                i === idx ? 'bg-purple-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {s.icon} {s.title}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
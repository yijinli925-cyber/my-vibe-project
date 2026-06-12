const emotions = [
  { id: 'family',  title: '家庭矛盾', description: '与家人关系紧张，沟通困难',  icon: '🏠', gradient: 'from-pink-400 to-rose-500', bg: 'bg-pink-50 hover:bg-pink-100' },
  { id: 'study',   title: '学业焦虑', description: '学习压力大，考试焦虑',     icon: '📚', gradient: 'from-blue-400 to-cyan-500',  bg: 'bg-blue-50 hover:bg-blue-100' },
  { id: 'social',  title: '人际内耗', description: '社交困扰，人际关系复杂',    icon: '👥', gradient: 'from-emerald-400 to-green-500', bg: 'bg-emerald-50 hover:bg-emerald-100' },
  { id: 'money',   title: '金钱匮乏', description: '经济压力，理财困扰',        icon: '💰', gradient: 'from-amber-400 to-yellow-500', bg: 'bg-amber-50 hover:bg-amber-100' },
];

export default function EmotionSelectionPage({ onSelect }) {
  return (
    <div className="min-h-screen px-4 py-8">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-8">
          <p className="text-sm text-purple-400 font-medium mb-1">Step 1</p>
          <h2 className="text-2xl font-bold text-gray-800">选择你目前的情绪状态</h2>
          <p className="text-gray-500 mt-1">请选择最符合你当前情况的一项</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {emotions.map((e) => (
            <div
              key={e.id}
              onClick={() => onSelect(e)}
              className={`${e.bg} emotion-card rounded-2xl p-5 flex flex-col items-center text-center transition-all duration-300`}
            >
              <span className="text-4xl mb-3">{e.icon}</span>
              <h3 className="font-bold text-gray-800 mb-1">{e.title}</h3>
              <p className="text-sm text-gray-600">{e.description}</p>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-gray-400 text-sm">
          选择一项，我们将为你提供个性化的心理疏导
        </p>
      </div>
    </div>
  );
}
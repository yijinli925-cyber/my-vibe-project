import { useState, useEffect, useRef } from 'react';

// 针对不同情绪的AI回复库
const aiResponsePool = {
  family: [
    "我能理解你的感受。与家人关系紧张确实不容易，但你愿意正视这个问题，说明你已经在成长了。",
    "家庭矛盾往往源于沟通不畅。试着从理解对方的立场开始，你会发现很多问题并不是不可调和的。",
    "谢谢你愿意分享这些。家人的期望有时会让我们感到压力，但记住，你的人生首先是你自己的。",
    "听起来你正在努力应对家庭关系带来的影响。这种感受完全可以理解，很多人都有类似的经历。",
    "每个人都有自己的节奏，不用急着解决所有家庭问题。慢慢来，一步一步改善就好。",
    "有时候，给自己和对方一些空间和时间，反而能让关系自然地好转。你不需要强迫自己立刻去面对一切。",
  ],
  study: [
    "学业压力确实很大，尤其是当你对自己的期望很高时。但请记住，学习是一场马拉松，不是短跑。",
    '焦虑源于对未来的不确定感。试着把注意力从"如果我失败了怎么办"转移到"我现在能做什么"上来。',
    "谢谢你愿意分享这些。面对学业焦虑，很多人都感到困扰，这很正常。你并不孤单。",
    "设定小目标，将大任务分解成可管理的小步骤，每完成一步就给自己一点奖励。进步不需要一步到位。",
    "听起来你在学业方面承受了不少压力。这种感受完全可以理解。试试番茄工作法，每次专注25分钟就好。",
    "学习效率和质量比时间长度更重要。充足的休息反而能让你学得更好。",
  ],
  social: [
    "人际关系确实复杂，但请记住：你不需要讨好所有人，只需要维护那些真正让你感到舒适的连接。",
    '内耗来自于你过度在意别人的评价。试着区分"我的感受"和"别人对我的看法"，你会发现很多担忧其实并不必要。',
    "谢谢你愿意分享这些。社交困扰是大学生最常见的问题之一，你不是一个人在经历这些。",
    '有时候，学会说"不"反而能让你的社交质量提高。真正的朋友会理解你的界限。',
    "听起来你正在处理一些人际关系的困扰。给自己一些时间，好的关系需要自然地发展，不需要强求。",
    "试着把注意力放在少数几个真正关心你的人身上，而不是试图让每个人都喜欢你。",
  ],
  money: [
    "经济压力确实让人焦虑，但请记住：你的价值不取决于你的钱包厚度。很多伟大的人都是从困难中走出来的。",
    "理财是一种需要学习的技能。开始记录你的开支，了解钱的去向，这是控制财务的第一步。",
    "谢谢你愿意分享这些。很多大学生都面临经济压力，你并不孤单，校园里有很多资源可以利用。",
    '区分"必需"和"想要"，在基本需求得到保障后，再去考虑非必要的消费。这能有效减轻经济焦虑。',
    "听起来你在为经济问题感到困扰。这种感受完全可以理解。试试寻找校内兼职或奖学金机会。",
    "困难时期反而能培养出更强大的生存能力。你现在经历的挑战，未来会成为你最宝贵的财富。",
  ],
};

// 针对不同风格的AI回复前缀
const stylePrefix = {
  gentle:       "亲爱的，",
  rational:     "从理性的角度来看，",
  professional: "你好，",
};

export default function ChatPage({ emotion, style, onEnd }) {
  const pool = aiResponsePool[emotion.id] || aiResponsePool.study;
  const prefix = stylePrefix[style.id] || "";
  const usedIdx = useRef(0); // 已使用的回复索引

  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'ai',
      text: `${prefix}我是你的心理疏导助手。听说你遇到了${emotion.title}的问题，想聊聊看吗？我在这里陪你。`,
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);

  // 自动滚动到底部
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const send = () => {
    if (!input.trim() || loading) return;

    const userMsg = { id: Date.now(), type: 'user', text: input.trim() };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    // 模拟AI回复（1~2秒延迟）
    setTimeout(() => {
      const aiText = prefix + pool[usedIdx.current % pool.length];
      usedIdx.current += 1;
      setMessages((prev) => [...prev, { id: Date.now() + 1, type: 'ai', text: aiText }]);
      setLoading(false);
    }, 800 + Math.random() * 800);
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-b from-white to-purple-50/30">
      {/* 顶栏 */}
      <div className="bg-white/90 backdrop-blur shadow-sm px-4 py-3 flex items-center sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <span className="text-xl">{emotion.icon}</span>
          <div>
            <h2 className="font-bold text-gray-800 text-sm">{emotion.title}</h2>
            <p className="text-xs text-gray-500">{style.icon} {style.title}风格</p>
          </div>
        </div>
        <button onClick={() => onEnd(messages)} className="btn-secondary text-xs ml-auto py-1.5 px-3">
          结束疏导 →
        </button>
      </div>

      {/* 消息区域 */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="max-w-lg mx-auto space-y-3">
          {messages.map((m) => (
            <div key={m.id} className={`flex ${m.type === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={m.type === 'user' ? 'user-chat' : 'ai-chat'}>
                {m.type === 'ai' && (
                  <span className="inline-block w-5 h-5 rounded-full bg-gradient-to-r from-purple-400 to-indigo-400 text-white text-xs flex items-center justify-center mr-2 float-left mt-0.5">AI</span>
                )}
                <span>{m.text}</span>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="ai-chat">
                <div className="flex gap-1 items-center h-5">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:0.15s]" />
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:0.3s]" />
                </div>
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>
      </div>

      {/* 输入区域 */}
      <div className="bg-white/90 backdrop-blur border-t px-4 py-3 sticky bottom-0 z-10">
        <div className="max-w-lg mx-auto flex gap-2">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKey}
            placeholder="输入你的想法..."
            rows={1}
            className="flex-1 border border-gray-200 rounded-full py-2.5 px-4 text-sm
                       focus:outline-none focus:ring-2 focus:ring-purple-300 resize-none"
          />
          <button
            onClick={send}
            disabled={!input.trim() || loading}
            className="btn-primary px-5 py-2.5 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            发送
          </button>
        </div>
      </div>
    </div>
  );
}
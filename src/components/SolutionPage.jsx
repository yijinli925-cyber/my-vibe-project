import { useState } from 'react';

const tabs = [
  { id: 'mind',     label: '心态调整', icon: '🧠' },
  { id: 'skill',    label: '实操技巧', icon: '🛠️' },
  { id: 'longterm', label: '长期建议', icon: '🌱' },
];

const solutions = {
  family: {
    mind: [
      "接受自己的情绪波动是正常的，不要过度自责。",
      "将注意力转向当下，而不是纠结于过去或担忧未来。",
      "尝试以积极的角度看待家庭关系，寻找其中的成长机会。",
      "记住，你并不孤单，很多人都经历过类似的家庭困扰。",
    ],
    skill: [
      '学习非暴力沟通技巧，用"我感到..."代替"你总是..."来表达需求。',
      "设定家庭互动的小目标，比如每周与家人进行一次真诚的对话。",
      '尝试"暂停法"：当情绪激动时先离开现场10分钟，冷静后再继续对话。',
      "寻找一个信任的朋友或师长倾诉，分享你的感受和困惑。",
    ],
    longterm: [
      "建立个人边界，学会在家庭关系中保持自我。",
      "考虑寻求专业的心理咨询帮助，学习更有效的沟通方式。",
      "培养兴趣爱好和社交圈子，丰富自己的生活内容。",
      "阅读关于家庭关系和心理健康的书籍，提升自我认知。",
    ],
  },
  study: {
    mind: [
      "接受自己的情绪波动是正常的，不要过度自责。",
      "将注意力转向当下，而不是纠结于过去或担忧未来。",
      "尝试以积极的角度看待学业压力，寻找其中的成长机会。",
      "记住，你并不孤单，很多同学都在经历类似的焦虑。",
    ],
    skill: [
      "每天写下3件让你感激的事情，培养感恩的心态。",
      "练习深呼吸：吸气4秒，屏息4秒，呼气4秒，重复几次。",
      "设定小目标，将大任务分解为可管理的小步骤。",
      "使用番茄工作法：每次专注25分钟，休息5分钟。",
    ],
    longterm: [
      "建立规律的作息和运动习惯，增强身心韧性。",
      "学习时间管理和压力管理技能。",
      "考虑寻求专业的心理咨询帮助。",
      "培养兴趣爱好，丰富生活内容，提升自我价值感。",
    ],
  },
  social: {
    mind: [
      "接受自己的社交需求是正常的，不要强迫自己迎合所有人。",
      '将注意力从"别人怎么看我"转移到"我想要什么样的关系"。',
      "尝试以积极的角度看待人际关系，寻找有价值的连接。",
      "记住，你并不孤单，社交困扰是大学生最常见的问题。",
    ],
    skill: [
      '学习"我陈述"技巧：用"我感到..."代替"你让我..."来表达情绪。',
      "设定社交边界，学会拒绝不合理的要求。",
      "尝试主动发起小规模社交，比如约一个同学喝咖啡。",
      "找到一个可以倾诉的朋友，分享你的社交困惑。",
    ],
    longterm: [
      "建立核心朋友圈，专注于少数有质量的社交关系。",
      "学习社交技能和情绪管理，参加社交技能培训。",
      "考虑寻求专业的心理咨询帮助。",
      "培养兴趣爱好，通过共同兴趣自然地建立社交连接。",
    ],
  },
  money: {
    mind: [
      "接受自己的经济状况是暂时的，不要让它定义你的价值。",
      '将注意力从"我没有什么"转移到"我可以做什么"。',
      "尝试以积极的角度看待经济压力，寻找其中的成长机会。",
      "记住，你并不孤单，很多大学生都在面对经济挑战。",
    ],
    skill: [
      "记录每天的开支，了解钱的去向，这是理财的第一步。",
      '区分"必需"和"想要"，优先满足基本需求。',
      "设定每月预算，并在月末复盘执行情况。",
      "寻找校内兼职或奖学金机会，增加收入来源。",
    ],
    longterm: [
      "学习基础理财知识，建立健康的消费习惯。",
      "规划职业发展路径，为未来的经济稳定做准备。",
      "考虑寻求学校的经济援助或心理咨询帮助。",
      "培养技能和能力，这是最值得投资的资产。",
    ],
  },
};

export default function SolutionPage({ emotion, onBack }) {
  const [tab, setTab] = useState('mind');
  const data = solutions[emotion.id] || solutions.study;
  const items = data[tab];

  return (
    <div className="min-h-screen px-4 py-8">
      <div className="max-w-md mx-auto">
        {/* 标题 */}
        <div className="text-center mb-8">
          <span className="text-4xl block mb-3">{emotion.icon}</span>
          <h2 className="text-2xl font-bold text-gray-800">疏导方案</h2>
          <p className="text-gray-500 mt-1">针对「{emotion.title}」的个性化建议</p>
        </div>

        {/* 标签切换 */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex bg-white rounded-full p-1 shadow-sm">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`px-4 py-2 rounded-full flex items-center gap-1.5 text-sm font-medium transition-all duration-300 ${
                  tab === t.id ? 'bg-purple-500 text-white shadow-md' : 'text-gray-500 hover:text-purple-500'
                }`}
              >
                <span>{t.icon}</span>
                <span>{t.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* 内容卡片 */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4 text-center">
            {tabs.find(t => t.id === tab)?.icon} {tabs.find(t => t.id === tab)?.label}
          </h3>
          <ul className="space-y-4">
            {items.map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-r from-purple-400 to-indigo-400 text-white text-xs flex items-center justify-center font-bold">
                  {i + 1}
                </span>
                <span className="text-gray-700 leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <button onClick={onBack} className="btn-secondary w-full py-3">
          返回首页 🏠
        </button>

        <p className="mt-6 text-center text-gray-400 text-sm">
          记住，心理健康很重要，你值得被关爱 💜
        </p>
      </div>
    </div>
  );
}
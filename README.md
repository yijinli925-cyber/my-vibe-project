# Psychological Console - 大学生心理疗愈App

这是一个为大学生设计的心理健康疗愈应用Demo，使用React和Tailwind CSS构建。

## 功能特性

1. **首页** - 应用名称、slogan、每日情绪语录和开始疏导按钮
2. **情绪选择页** - 四种常见大学生情绪问题卡片（家庭矛盾、学业焦虑、人际内耗、金钱匮乏）
3. **风格选择页** - 左右滑动切换AI话术风格（温柔倾听、理性引导、专业温和）
4. **AI对话页** - 全屏聊天界面，支持无轮次对话
5. **方案页** - 分标签展示疏导方法（心态调整、实操技巧、长期建议）

## 如何运行

### 方法一：快速预览（推荐）

直接打开 `demo.html` 文件即可在浏览器中预览完整功能。

### 方法二：使用开发服务器

如果要运行完整的开发环境，请执行以下操作：

1. 确保已安装Node.js
2. 在项目根目录下执行：
   ```
   npm install
   ```
3. 构建项目：
   ```
   npm run build
   ```
4. 运行开发服务器：
   ```
   npm run dev
   ```

注意：在某些环境下，`npm run dev` 可能无法正常工作。如果遇到问题，请直接使用 `demo.html` 文件。

## 设计特色

- **活泼元气的视觉风格** - 采用渐变色和圆角设计，适合大学生用户群体
- **响应式布局** - 适配各种设备屏幕尺寸
- **流畅的动画效果** - 提升用户体验
- **直观的操作流程** - 从选择情绪到获得疏导方案的完整流程

## 技术栈

- React 18
- Tailwind CSS 3
- Babel for JSX transpilation

## 项目结构

```
psychological-console/
├── demo.html          # 完整的单文件演示版本
├── src/               # 源代码目录
│   ├── App.js         # 主应用组件
│   ├── index.js       # 应用入口
│   ├── index.css      # 样式文件
│   └── components/    # 组件目录
│       ├── HomePage.js
│       ├── EmotionSelectionPage.js
│       ├── StyleSelectionPage.js
│       ├── ChatPage.js
│       └── SolutionPage.js
├── public/            # 静态资源
│   └── index.html
├── webpack.config.js  # Webpack配置
├── tailwind.config.js # Tailwind配置
└── package.json       # 项目配置
```

## 使用说明

1. 访问首页，点击"开始疏导"按钮
2. 选择当前面临的主要情绪问题
3. 选择你偏好的疏导风格
4. 进入AI对话界面，与心理疏导助手交流
5. 完成对话后查看个性化的疏导方案
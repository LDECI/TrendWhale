# 🐋 TrendWhale

预测 GitHub 项目是否会成为热门！

## 功能特性

- 🔮 **AI 驱动预测**：使用 DeepSeek API 分析仓库数据
- 📊 **多维度分析**：增长势头、社区参与度、代码质量、时效性
- 🌐 **Web 应用**：美观的网页界面进行预测
- 🧩 **Chrome 插件**：在 GitHub 页面实时显示预测徽章
- 💎 **现代技术栈**：Next.js 15 + TypeScript + Tailwind CSS

## 快速开始

### 前提条件

- Node.js 20+
- npm 或 yarn
- DeepSeek API Key

### 安装

1. 克隆仓库
```bash
git clone <你的仓库地址>
cd trendwhale
```

2. 安装依赖
```bash
npm install
```

3. 设置环境变量
```bash
cp .env.local.example .env.local
# 编辑 .env.local 并添加你的 DEEPSEEK_API_KEY
```

4. 运行开发服务器
```bash
npm run dev
```

5. 打开 [http://localhost:3000](http://localhost:3000)

## 使用方法

### Web 应用

1. 访问 [http://localhost:3000](http://localhost:3000)
2. 粘贴 GitHub 仓库 URL（例如：`https://github.com/facebook/react`）
3. 点击 "🔮 预测爆火指数"
4. 查看预测结果！

### Chrome 插件

1. 打开 Chrome 并访问 `chrome://extensions/`
2. 启用 "开发者模式"
3. 点击 "加载已解压的扩展程序"
4. 选择本项目的 `extension/` 文件夹
5. 访问任何 GitHub 仓库即可看到预测徽章！

## 项目结构

```
TrendWhale/
├── app/
│   ├── api/predict/route.ts    # 预测 API 端点
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx                # Web 界面
├── lib/
│   ├── types.ts                # 类型定义
│   ├── github.ts               # GitHub 数据获取
│   ├── community.ts            # Hacker News/Twitter 数据
│   ├── fetch-signals.ts        # 数据整合
│   ├── prompt.ts               # 提示词工程
│   └── ai.ts                   # DeepSeek API 集成
├── extension/
│   ├── manifest.json
│   ├── content.js
│   ├── content.css
│   └── popup.html
├── package.json
├── tsconfig.json
└── README.md
```

## API 端点

### POST /api/predict

预测仓库是否会成为热门。

**请求体：**
```json
{
  "repoUrl": "https://github.com/owner/repo"
}
```

**响应：**
```json
{
  "success": true,
  "data": {
    "repo": { "full_name": "owner/repo", ... },
    "prediction": {
      "probability": 85,
      "dimensions": {
        "growth_momentum": 90,
        "community_engagement": 80,
        "code_quality": 75,
        "timing_relevance": 95
      },
      "analysis": "项目分析...",
      "similar_trending": ["langchain-ai/langchain", ...]
    }
  }
}
```

## 部署

### Vercel

1. 将代码推送到 GitHub
2. 在 [Vercel](https://vercel.com) 中导入项目
3. 添加环境变量 `DEEPSEEK_API_KEY`
4. 部署！

### 环境变量

| 变量 | 描述 | 是否必需 |
|------|------|----------|
| `DEEPSEEK_API_KEY` | 你的 DeepSeek API 密钥 | 是 |
| `GITHUB_TOKEN` | GitHub 个人访问令牌（用于更高的 API 速率限制） | 否 |

## 技术栈

- **框架**：Next.js 15（App Router）
- **语言**：TypeScript
- **样式**：Tailwind CSS
- **AI**：DeepSeek API（通过 OpenAI SDK）
- **API**：GitHub REST API、Hacker News Algolia API

## 许可证

MIT

## 贡献

欢迎贡献！随时提交 issues 或 pull requests。

---

由 TrendWhale 团队 用心打造 ❤️

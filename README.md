# 🐋 TrendWhale

Predict if a GitHub repository will become trending!

## Features

- 🔮 **AI-Powered Prediction**: Uses DeepSeek API to analyze repository data
- 📊 **Multi-Dimensional Analysis**: Growth momentum, community engagement, code quality, timing relevance
- 🌐 **Web Application**: Beautiful web interface for predictions
- 🧩 **Chrome Extension**: Real-time prediction badge on GitHub pages
- 💎 **Modern Tech Stack**: Next.js 15 + TypeScript + Tailwind CSS

## Quick Start

### Prerequisites

- Node.js 20+
- npm or yarn
- DeepSeek API Key

### Installation

1. Clone the repository
```bash
git clone <your-repo-url>
cd trendwhale
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
```bash
cp .env.local.example .env.local
# Edit .env.local and add your DEEPSEEK_API_KEY
```

4. Run the development server
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Usage

### Web Application

1. Go to [http://localhost:3000](http://localhost:3000)
2. Paste a GitHub repository URL (e.g., `https://github.com/facebook/react`)
3. Click "🔮 预测爆火指数"
4. View the prediction results!

### Chrome Extension

1. Open Chrome and go to `chrome://extensions/`
2. Enable "Developer mode"
3. Click "Load unpacked"
4. Select the `extension/` folder from this project
5. Visit any GitHub repository to see the prediction badge!

## Project Structure

```
TrendWhale/
├── app/
│   ├── api/
│   │   └── predict/
│   │       └── route.ts      # Prediction API endpoint
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx              # Web interface
├── lib/
│   ├── types.ts              # Type definitions
│   ├── github.ts             # GitHub data fetching
│   ├── community.ts          # Hacker News/Twitter data
│   ├── fetch-signals.ts      # Data aggregation
│   ├── prompt.ts             # Prompt engineering
│   └── ai.ts                 # DeepSeek API integration
├── extension/
│   ├── manifest.json
│   ├── content.js
│   ├── content.css
│   └── popup.html
├── package.json
├── tsconfig.json
└── README.md
```

## API Endpoints

### POST /api/predict

Predict if a repository will become trending.

**Request Body:**
```json
{
  "repoUrl": "https://github.com/owner/repo"
}
```

**Response:**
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
      "analysis": "Project analysis...",
      "similar_trending": ["langchain-ai/langchain", ...]
    }
  }
}
```

## Deployment

### Vercel

1. Push your code to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Add environment variable `DEEPSEEK_API_KEY`
4. Deploy!

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `DEEPSEEK_API_KEY` | Your DeepSeek API key | Yes |
| `GITHUB_TOKEN` | GitHub Personal Access Token (for higher rate limits) | No |

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **AI**: DeepSeek API (via OpenAI SDK)
- **APIs**: GitHub REST API, Hacker News Algolia API

## License

MIT

## Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

---

Built with ❤️ by TrendWhale Team

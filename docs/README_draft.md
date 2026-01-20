# 🚀 Infinity Blog: Autonomous AI News Aggregator

> A 100% autonomous, self-healing, free-to-run blogging engine powered by Cloudflare Workers, Astro, and Google Gemini.

[![Deploy to Cloudflare Pages](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/your-username/infinity-blog)
![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Status](https://img.shields.io/badge/status-autonomous-green.svg)

## 🌟 Features

*   **Zero-Interaction**: The system runs on a schedule (Cron), finds news, writes posts, and publishes them without human input.
*   **Infrastructure-as-Code**: Entirely Serverless.
    *   **Brain**: Cloudflare Workers (Content Generation).
    *   **Memory**: GitHub Repo (Markdown Storage) + KV (State).
    *   **Face**: Astro (Static Site).
*   **Cost: $0.00**: Designed specifically to run within the free tiers of Cloudflare, GitHub, and Gemini API.
*   **Smart SEO**: Auto-generates Meta Tags, JSON-LD Schema, and Sitemaps.

## 🏗 Architecture

```mermaid
graph LR
    Cron(⏱ 8hr) --> Worker[👷 Content Worker]
    Worker -->|1. Fetch| NewsAPI
    Worker -->|2. Write| GeminiAPI
    Worker -->|3. Commit| GitHub
    GitHub -->|Trigger| Pages[⚡ Cloudflare Pages]
    Pages -->|Build| WWW(🌍 Live Site)
```

## 🛠 Prerequisites

*   **Cloudflare Account** (Workers & Pages enabled).
*   **GitHub Account** (Repo for content).
*   **Google AI Studio Key** (Gemini Flash model).
*   **NewsAPI Key** (or any RSS feed URL).

## 🚀 Quick Start (DEPLOY_OWN_BLOG)

1.  **Clone & Install**:
    ```bash
    git clone https://github.com/your-username/infinity-blog.git
    cd infinity-blog
    npm install
    ```

2.  **Configure Environment**:
    Rename `.env.example` to `.env` and add:
    ```bash
    AI_API_KEY=your_gemini_key
    GITHUB_TOKEN=your_pat_token
    NEWS_API_KEY=your_news_key
    ```

3.  **Deploy Worker (The Brain)**:
    ```bash
    cd workers/generator
    npx wrangler deploy
    npx wrangler secret put AI_API_KEY  # Securely upload keys
    ```

4.  **Connect Pages (The Face)**:
    *   Go to Cloudflare Dashboard > Pages > Create Project > Connect GitHub.
    *   Build Command: `npm run build`
    *   Output Directory: `dist`

## ⚙️ Configuration

Tweak the behavior in `config/rotation.json`:

```json
{
  "schedule": [
    { "hour": 8, "niche": "Tech", "prompt_id": "news_summary" },
    { "hour": 20, "niche": "Motivation", "prompt_id": "quote_analysis" }
  ]
}
```

## 🛡️ Security & Maintenance

*   **Keys**: Never commit API keys. Use `wrangler secret`.
*   **Logs**: Check Cloudflare Worker Logs for generation failures.
*   **Backup**: The GitHub repo is the source of truth. Mirror it weekly if paranoid.

## 🤝 Contributing

This is a self-running project, but PRs for new "Prompt Templates" or "Architectural Optimizations" are welcome.

## 📄 License

MIT. Go build your empire.

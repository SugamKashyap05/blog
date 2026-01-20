# 🚀 Infinity Blog

> A 100% autonomous, self-healing, free-to-run blog powered by AI.

[![CI](https://github.com/your-username/infinity-blog/actions/workflows/ci.yml/badge.svg)](https://github.com/your-username/infinity-blog/actions)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

## ✨ Features

- **Zero-Touch Publishing**: AI generates, commits, and publishes content automatically.
- **$0 Infrastructure**: Runs entirely on Cloudflare + GitHub free tiers.
- **SEO-First**: Auto-generated sitemaps, JSON-LD schema, and meta tags.
- **Dark Mode**: System preference detection with toggle.

## 🏗 Tech Stack

| Component | Technology |
|-----------|------------|
| Frontend | Astro + Tailwind CSS |
| Backend | Cloudflare Workers |
| AI | Google Gemini |
| Storage | GitHub (Markdown) + KV |
| Hosting | Cloudflare Pages |

## 🚀 Quick Start

```bash
# Clone
git clone https://github.com/your-username/infinity-blog.git
cd infinity-blog

# Install Frontend
npm install

# Install Worker
cd workers/generator && npm install

# Run Dev Server
npm run dev
```

## ⚙️ Configuration

1. **Environment**: Copy `.env.example` to `.env`
2. **Worker Secrets**: 
   ```bash
   cd workers/generator
   npx wrangler secret put AI_API_KEY
   npx wrangler secret put GITHUB_TOKEN
   ```
3. **KV Namespace**: Update `wrangler.toml` with your KV IDs

## 📁 Project Structure

```
infinity-blog/
├── src/                  # Astro Frontend
│   ├── components/       # UI Components
│   ├── content/          # Blog Posts (Markdown)
│   ├── layouts/          # Page Layouts
│   └── pages/            # Routes
├── workers/generator/    # Cloudflare Worker
│   ├── config/           # Rotation & Prompts
│   └── src/              # Worker Logic
└── public/               # Static Assets
```

## 🤖 How It Works

1. **Cron Trigger** (3x daily) → Worker runs
2. **Fetch Trends** → NewsAPI/RSS
3. **Generate** → Gemini AI writes post
4. **Commit** → GitHub API pushes `.md`
5. **Deploy** → Cloudflare Pages rebuilds
6. **Live** → New post is published

## 📄 License

MIT

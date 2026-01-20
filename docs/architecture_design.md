# Architecture & Tech Stack (Phase 2)

## 1. High-Level Architecture
The system follows a **JAMstack (JavaScript, APIs, Markup)** architecture, decoupled into three distinct layers:
1.  **Content Engine (The Brain)**: A **Cloudflare Worker** (Cron Trigger) that fetches data, runs AI generation, and commits Markdown to Git via API.
2.  **Storage (The Memory)**: A GitHub Repository acting as the "Headless CMS".
3.  **Presentation (The Face)**: Astro Static Site Generator (SSG) building HTML files hosted on Cloudflare Pages.

```mermaid
graph TD
    subgraph Automation ["Automation (Cloudflare Workers)"]
        Cron["Cron Trigger (Every 8 Hours)"] --> Worker["Worker Script"]
        Worker -->|1. Fetch Trends| NewsAPI["News/Trends APIs"]
        Worker -->|2. Generate Content| LLM["AI Model (Gemini/DeepSeek)"]
        Worker -->|3. Commit Content| GitAPI["GitHub REST API"]
    end

    subgraph Storage ["Storage (GitHub Repo)"]
        GitAPI -->|Push| Content["Markdown Content /src/content"]
    end

    subgraph BuildDeploy ["Build & Deploy (Cloudflare Pages)"]
        Content -->|Webhook| Build["Astro Build"]
        Build --> Deploy["CDN Edge Deployment"]
    end

    subgraph UserExperience ["User Experience"]
        Deploy -->|Serve| Browser["User Browser"]
        Browser -->|Track| Analytics["Cloudflare Analytics"]
    end
```

## 2. Technology Choices (Free-Tier Optimization)

| Component | Choice | Rationale | Cost |
| :--- | :--- | :--- | :--- |
| **Frontend** | **Astro** | Best-in-class performance (Zero-JS by default). Native Markdown support. | $0 |
| **Hosting** | **Cloudflare Pages** | Unlimited bandwidth, global CDN, fast builds. | $0 |
| **Automation** | **Cloudflare Workers** | Serverless, edge-network speed, 100k requests/day free. | $0 |
| **AI Source** | **Google Gemini API** | Generous free tier (15 RPM). High quality context window. | $0 |
| **CMS** | **Git-based (Markdown)** | No database required. Complete version control. | $0 |
| **Styling** | **Tailwind CSS** | Standard, utility-first, easy to make "Premium" with plugins. | $0 |
| **Analytics** | **Cloudflare Web** | Privacy-first (no cookie banners needed), accurate, free. | $0 |
| **Images** | **Pollinations AI** | Free, unlimited image generation API. | $0 |

## 3. Automation Pipeline Design
The `content-generator` Cloudflare Worker will handle the autonomy:

1.  **Schedule**: **Cron Trigger** runs at 08:00, 14:00, 20:00 UTC.
2.  **Step 1 - Research**:
    *   Query NewsAPI (or RSS feeds) for "top headlines technology".
    *   Select the most relevant story that hasn't been covered (check `history.json` from KV or repo).
3.  **Step 2 - Write**:
    *   Prompt LLM with the news context + "Write a witty, engaging blog post...".
    *   Prompt LLM to generate SEO meta tags (Description, Title, Keywords).
4.  **Step 3 - Visuals**:
    *   Prompt LLM to generate an Image Prompt.
    *   Fetch image from `pollinations.ai`.
    *   Upload image to Cloudflare R2 or commit to GitHub (Base64 -> File).
5.  **Step 4 - Publish**:
    *   Use **Octokit** (GitHub API) to create a new file `src/content/posts/YYYY-MM-DD-slug.md`.
    *   This commit automatically triggers a Cloudflare Pages build.

## 4. Frontend & SEO Strategy
*   **Astro Content Collections**: Type-safe Markdown handling.
*   **SEO**:
    *   `astro-seo` for meta tag management.
    *   `@astrojs/sitemap` for auto-generating sitemaps on build.
    *   `robots.txt` generated automatically.
    *   Schema.org structured data (Article, Breadcrumb) injected into `<head>`.

## 5. Directory Structure
```
/
├── .github/
│   └── workflows/
│       └── (Deployment handled by CF Pages)
├── workers/
│   └── generator/             # Cloudflare Worker code
│       ├── src/
│       │   ├── index.ts       # Cron handler
│       │   ├── research.ts
│       │   └── writer.ts
│       └── wrangler.toml      # Worker config
├── src/
│   ├── content/               # The "Database"
│   │   └── blog/
│   ├── layouts/
│   ├── components/
│   └── pages/
└── astro.config.mjs
```

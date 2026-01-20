# Data Schema & Modeling (Phase 3)

## 1. Content Storage Strategy
We will use a hybrid "Git + KV" strategy:
*   **Static Content (Articles)**: Markdown with Frontmatter stored in GitHub (`/src/content/blog/`).
*   **Dynamic State (History, Config)**: Cloudflare KV (Key-Value) storage for fast, edge-accessible state management without a SQL DB.

## 2. Blog Post Schema (Markdown Frontmatter)
The standard schema for every generated article.

```yaml
---
title: "The Future of AI: What Changed This Week?"
slug: "future-of-ai-changes-week-42-2025"
description: "A deep dive into the latest AI breakthroughs..."
pubDate: 2025-10-24T14:00:00Z
updatedDate: 2025-10-24T14:00:00Z
author: "AI Editor"
image:
  url: "/images/2025/ai-future.webp"
  alt: "Futuristic robot reading a newspaper"
  credit: "Pollinations AI"
tags: ["Artificial Intelligence", "Tech News", "Machine Learning"]
category: "Tech"
draft: false # Status: true (draft), false (published)
affiliateParams: # Optional context for affiliate injection
  product: "hosting"
  context: "web deployment"
relatedPosts: # Array of slugs for internal linking
  - "ai-coding-tools"
  - "serverless-architecture"
---
```

## 3. Configuration & Rotation Models (KV / JSON)
Stored in Cloudflare KV (or `config/rotation.json` in repo for simpler versioning).

### Category Rotation Schema
```json
{
  "schedule": [
    { "time": "08:00", "category": "Tech", "focus": "News" },
    { "time": "14:00", "category": "Finance", "focus": "Evergreen" },
    { "time": "20:00", "category": "Motivation", "focus": "Quote" }
  ],
  "keywords": {
    "Tech": ["AI", "Serverless", "React", "Python", "Crypto"],
    "Finance": ["Savings", "Investing", "Budgeting", "Side Hustle"],
    "Motivation": ["Stoicism", "Productivity", "Mindset", "Discipline"]
  }
}
```

### Affiliate Link Schema
Map keywords to monetization URLs.
```json
{
  "version": 1,
  "mappings": [
    { "keyword": "web hosting", "url": "https://bluehost.com/track/...", "weight": 1.0 },
    { "keyword": "learn python", "url": "https://udemy.com/python/...", "weight": 0.8 }
  ]
}
```

## 4. Automation State (KV)
To prevent duplicates and track sources.

### Prompt History (Deduplication)
**Key**: `history:source_url_hash`
**Value**:
```json
{
  "sourceUrl": "https://techcrunch.com/...",
  "publishedSlug": "techcrunch-analysis-2025",
  "scrapedAt": "2025-10-24T07:55:00Z",
  "status": "published"
}
```

## 5. Analytics Event Schema
Lightweight events sent to Cloudflare Analytics (or custom log-drain).

```typescript
interface AnalyticsEvent {
  event: 'view' | 'click' | 'scroll_depth';
  path: string;        // e.g., /blog/post-slug
  referrer: string;    // e.g., google.com
  timestamp: number;
  meta?: {
    clickUrl?: string; // For outgoing affiliate clicks
    depth?: number;    // 25, 50, 75, 100%
  };
}
```

## 6. Migration Path (Future Proofing)
If we outgrow Markdown/Git (e.g., >10k posts), we migrate to a proper DB (SQLite/Postgres).

**Migration Logic (JSON Export)**:
Since frontmatter is structured, a simple script can parse all `.md` files:
```javascript
// Pseudo-code for Future Migration
const posts = fs.readdirSync('/posts').map(file => {
  const { data, content } = matter(read(file));
  return {
    ...data,
    body: content,
    format: 'markdown'
  };
});
db.insertMany('posts', posts);
```

## 7. Internal Linking Model
*   **Strategy**: "Tag Cluster"
*   **Implementation**: At build time (Astro), create a graph of `Tag -> [Post1, Post2]`.
*   **Logic**: When generating Post X with tags [A, B], look up 3 most recent posts that share tag A or B and inject them into `relatedPosts`.

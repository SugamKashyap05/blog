# Launch & Growth Strategy (Phase 10)

## 1. Landing Page Copy (SEO-Optimized)
**Headline**: "The Future of Tech, Delivered by AI."
**Sub-headline**: "Stay ahead of the curve with real-time insights on AI, Coding, and Finance. Curated by algorithms, Refined for humans."
**Meta Description**: "Infinity Blog: Your autonomous source for breaking tech news, developer tutorials, and market trends. Updated 3x daily."

## 2. Seed Content Generation (Day 0)
To avoid launching an empty "Ghost Town", run the `seed.js` script to backfill content:
*   **Action**: Generate 10 articles per category (30 total) using "Evergreen" prompts.
*   **Topics**:
    *   *Tech*: "Top 10 VS Code Extensions", "What is RAG?", "Next.js vs Remix".
    *   *Motivation*: "Marcus Aurelius on Productivity", "The 5 AM Club Summary".
    *   *Finance*: "Compound Interest Explained", "ETF vs Mutual Funds".

## 3. SEO & Analytics Setup
1.  **Google Search Console (GSC)**:
    *   Add Property -> DNS Verification (Cloudflare).
    *   Submit Sitemap: `https://site.com/sitemap-index.xml`.
2.  **Indexing API** (Optional but recommended):
    *   Use `googleapis` Node client to explicitly ping Google on every new post publish.

## 4. Content Growth Roadmap (90 Days)
*   **Month 1: The Foundation (Traffic: 0-1k)**
    *   Focus: "Long Tail Keywords".
    *   Cadence: 3 posts/day.
    *   Goal: Get 50 URLs indexed.
*   **Month 2: The Authority (Traffic: 1k-10k)**
    *   Focus: "News Jacking" (Trending topics).
    *   Cadence: 5 posts/day (Add "Afternoon Update").
    *   Monetization: Turn on Affiliate Links for "Software" keywords.
*   **Month 3: The Scale (Traffic: 10k+)**
    *   Focus: "Viral/Social".
    *   Action: Worker auto-posts summaries to X/Twitter.
    *   Monetization: Apply for AdSense / Mediavine Journey.

## 5. Niche Expansion Strategy
**Trigger**: When a category hits >100 daily views for 7 days.
**Action**:
1.  **Sub-Niche**: Split "Tech" into "AI News" and "Web Dev".
2.  **New Config**: Add to `rotation.json`.
3.  **Clone**: If a niche dominates (e.g., 90% traffic is Finance), spin it off into a dedicated domain (`infinity-finance.com`) using the same codebase.

## 6. Monetization Activation Checklist
- [ ] **Traffic Gate**: Reach 1,000 monthly users.
- [ ] **Trust**: Add "About", "Privacy Policy", "Terms" (Required by AdSense).
- [ ] **Affiliate**: Sign up for Amazon Associates (Generic) and specialized SaaS programs.
- [ ] **Ads**: Place `ads.txt` in `/public`. Enable Auto-Ads.

## 7. Long-Term Vision: "1 AI → 100 Blogs"
**The Flywheel Effect**:
1.  **Single Core**: One codebase, one Worker script.
2.  **Multi-Config**: 100 Git Repos, each with a different `config.json` (Niche, Tone, Schedule).
3.  **Central Brain**: The AI logic improves once, and all 100 blogs get smarter instantly.
4.  **Zero Overhead**: Cloudflare Free Tier scales horizontally. Infrastructure cost remains ~$0 until significant scale.

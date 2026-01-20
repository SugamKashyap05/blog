# Security & Performance Strategy (Phase 7)

## 1. Secret Management (Zero-Trust)
*   **Worker Secrets**: API Keys (Gemini, GitHub Token) are stored as encrypted secrets in Cloudflare Workers Dashboard, never in `wrangler.toml` or git.
    *   Command: `npx wrangler secret put GEMINI_API_KEY`
*   **Environment Variables**: Non-sensitive config (e.g., `SITE_URL`) in `wrangler.toml` `[vars]`.

## 2. Rate Limiting & Bot Protection
*   **Bot Fight Mode**: Enable "Super Bot Fight Mode" (Free) on Cloudflare Dashboard to block scraping requests to the frontend.
*   **Worker Rate Limiting**: The Content Generator Worker triggers via Cron, so it's internal.
    *   *Defense*: Verify `event.scheduled` property to ensure it's not triggered via HTTP fetch by an external actor (or disable HTTP routes entirely for this Worker).

## 3. Content Sanitization (Injection Prevention)
*   **Goal**: Prevent LLM hallucinations from injecting `<script>` tags.
*   **Implementation**:
    *   AI Output: Strict Markdown parsing.
    *   Build Time: Astro's Markdown parser (Remark/Rehype) automatically escapes HTML by default.
    *   Explicitly strip `<script>`, `<iframe>` (except trusted YouTube), and `onclick` attributes if raw HTML is ever used.

## 4. Prompt Optimization (Cost & Speed)
*   **Token Efficiency**:
    *   Use "Reference Codes" instead of re-explaining rules (e.g., "Style: System Prompt B").
    *   Strip whitespace/formatting from prompts sent to API.
*   **Caching**: If 3 categories run at 08:00, use `Promise.all` to run in parallel, reducing total execution time (Worker CPU limits are tight).

## 5. Caching & Edge Performance
*   **HTML caching**: "Cache Everything" Page Rule in Cloudflare.
    *   `Edge Cache TTL`: 1 month (Invalidated on new deployment).
    *   `Browser Cache TTL`: 4 hours.
*   **Assets**: Images/CSS set to `Cache-Control: public, max-age=31536000, immutable`.

## 6. Security Headers (HSTS, CSP)
**File**: `public/_headers` (Cloudflare Pages spec)
```text
/*
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
  Content-Security-Policy: default-src 'self'; img-src 'self' https://pollinations.ai; script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline';
```

## 7. Build Pipeline Optimization
*   **Incremental Builds**: Since we use SSG, every commit rebuilds everything.
    *   *Optimization*: Use `turbo` (if monorepo) or Cloudflare's build cache.
    *   *Asset Optimization*: Minify CSS/JS during build.

## 8. Backup Strategy
*   **Git is Master**: The repo *is* the backup.
*   **Redundancy**: A weekly GitHub Action acts as a "Mirror":
    *   `git push --mirror https://gitlab.com/username/backup-repo.git`
    *   Ensures that if GitHub access is lost, the content survives.

## 9. Cron Job Stability (Stress Testing)
*   **Timeout Handling**: Workers have 10ms (CPU) and 30s (Wall time) limits on free tier.
*   **Strategy**:
    *   Split tasks: 1 Worker invocation = 1 Article generation.
    *   Do NOT loop through 10 articles in one request.
    *   If AI is slow, use `event.waitUntil` to allow background completion (where supported) or fail gracefully and retry next hour.

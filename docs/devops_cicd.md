# DevOps & CI/CD Strategy (Phase 9)

## 1. The "Zero-Touch" Pipeline Flow
The core philosophy is event-driven automation. No humans press "Deploy".

```mermaid
sequenceDiagram
    participant Timer as Cloudflare Cron
    participant Worker as Content Worker
    participant Git as GitHub Repo
    participant CI as GitHub Actions
    participant CD as Cloudflare Pages
    
    Timer->>Worker: Trigger (08:00 UTC)
    Worker->>Worker: Generate Content (AI)
    Worker->>Git: Commit new .md file (API)
    Git->>CI: Push Event
    CI->>CI: Run Tests (Vitest, Lint)
    CI->>CD: Deployment Trigger (Automatic)
    CD->>CD: Build Astro Site
    CD->>User: Serve New Content
```

## 2. GitHub Actions (CI - Continuous Integration)
**File**: `.github/workflows/ci.yml`
Runs on every push to `main` (including auto-commits).
*   **Job 1: Quality Check**:
    *   `npm install`
    *   `npm run lint` (Astro check)
    *   `npm run test` (Vitest for logic)
*   **Optimization**: Use `ubuntu-latest` and `actions/cache@v3` for `node_modules` to keep runtime < 1 min.

## 3. Cloudflare Pages (CD - Continuous Deployment)
**Configuration**:
*   **Build Command**: `npm run build`
*   **Build Output Directory**: `dist`
*   **Auto-Deploy**: Enabled for `main` branch.
*   **Environment Variables**:
    *   `NODE_VERSION`: 18+
    *   `VITE_SITE_URL`: Production URL.

## 4. Environment Strategy
*   **Production**: `main` branch -> `https://myblog.com`
*   **Preview**: Any Pull Request -> `https://pr-123.myblog.pages.dev`
    *   Useful for testing code changes (new layouts) before merging.
    *   Content automation *always* targets `main` directly to bypass PR approvals for speed.

## 5. Monitoring & Logging (Free Tier)
*   **Uptime**: `UptimeRobot` (Free) pinging homepage every 5 min.
*   **Generation Logs**:
    *   The Worker logs "Success/Fail" to **Cloudflare KV** (Key: `logs:gen:YYYY-MM-DD`).
    *   We can build a simple "Status Page" checking this KV key.
*   **Worker Analytics**: Cloudflare Dashboard shows request count/errors/CPU time.

## 6. Rollback Workflow
Cloudflare Pages makes rollbacks instant.
1.  **Bad Deploy?** (e.g., broken CSS).
2.  **Action**: Go to Cloudflare Dashboard -> Deployments.
3.  **Click**: "Rollback to previous deployment".
4.  **Time**: 5 seconds.

## 7. Optimizing CI/CD for Limits
*   **GitHub Actions**: Limit concurrency. Define `concurrency: group: ci-${{ github.ref }}` to cancel out-dated builds.
*   **Worker Limits**:
    *   If generation takes >30s (Worker Limit), split it.
    *   **Step 1**: Generate Title/Outline -> KV. Return.
    *   **Step 2**: (Next Cron) Read KV, Generate Body -> Commit.

## 8. Failure Notifications
Because we don't look at dashboards:
*   **Worker**: On `catch (e)`, send a POST request to a **Discord Webhook**.
*   **Message**: "🚨 Content Gen Failed using Gemini: [Error Message]"
*   **Action**: Admin gets a push notification on phone.

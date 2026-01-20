# 🔧 Setup Guide: API Keys & Environment Variables

This guide walks you through obtaining every API key and configuring your environment.

---

## 1. Cloudflare Account & Worker Setup

### Step 1.1: Create Cloudflare Account
1. Go to [dash.cloudflare.com](https://dash.cloudflare.com)
2. Click **Sign Up** (or log in if you have an account)
3. Verify your email

### Step 1.2: Install Wrangler CLI
```bash
npm install -g wrangler
```

### Step 1.3: Login to Wrangler
```bash
wrangler login
```
This opens a browser window. Click **Allow** to authorize.

### Step 1.4: Create KV Namespace
```bash
cd e:\git\blog\workers\generator
wrangler kv:namespace create "KV"
wrangler kv:namespace create "KV" --preview
```

**Copy the output IDs** and update `wrangler.toml`:
```toml
[[kv_namespaces]]
binding = "KV"
id = "paste-your-production-id-here"
preview_id = "paste-your-preview-id-here"
```

---

## 2. Google Gemini API Key

### Step 2.1: Go to Google AI Studio
1. Visit [aistudio.google.com](https://aistudio.google.com)
2. Sign in with your Google account

### Step 2.2: Create API Key
1. Click **Get API Key** in the left sidebar
2. Click **Create API Key**
3. Select a project (or create new)
4. **Copy the API key** (starts with `AIza...`)

### Step 2.3: Add to Cloudflare Secrets
```bash
cd e:\git\blog\workers\generator
wrangler secret put AI_API_KEY
```
Paste your Gemini API key when prompted.

---

## 3. GitHub Personal Access Token (PAT)

### Step 3.1: Go to GitHub Settings
1. Visit [github.com/settings/tokens](https://github.com/settings/tokens)
2. Click **Generate new token (classic)**

### Step 3.2: Configure Token
- **Note**: `infinity-blog-worker`
- **Expiration**: 90 days (or longer)
- **Scopes**: Check these boxes:
  - `repo` (Full control of private repositories)
  - `workflow` (Update GitHub Action workflows)

### Step 3.3: Generate & Copy
1. Click **Generate token**
2. **Copy immediately** (you won't see it again!)

### Step 3.4: Add to Cloudflare Secrets
```bash
wrangler secret put GITHUB_TOKEN
```
Paste your GitHub token when prompted.

---

## 4. NewsAPI Key (Optional)

> **Note**: The worker has a mock fallback if you skip this.

### Step 4.1: Register
1. Go to [newsapi.org](https://newsapi.org)
2. Click **Get API Key**
3. Fill in the form and submit

### Step 4.2: Get Your Key
1. Check your email for confirmation
2. Your API key will be shown in the dashboard

### Step 4.3: Add to Cloudflare Secrets
```bash
wrangler secret put NEWS_API_KEY
```

---

## 5. Update `wrangler.toml`

Open `e:\git\blog\workers\generator\wrangler.toml` and update:

```toml
name = "infinity-blog-generator"
main = "src/index.ts"
compatibility_date = "2024-01-01"

[triggers]
crons = ["0 8 * * *", "0 14 * * *", "0 20 * * *"]

[[kv_namespaces]]
binding = "KV"
id = "YOUR_KV_ID_HERE"           # <- Replace
preview_id = "YOUR_PREVIEW_ID"   # <- Replace

[vars]
GITHUB_OWNER = "your-github-username"  # <- Replace
GITHUB_REPO = "infinity-blog"          # <- Replace (your repo name)
```

---

## 6. Deploy the Worker

```bash
cd e:\git\blog\workers\generator
wrangler deploy
```

✅ **Success!** Your worker is now live at:
`https://infinity-blog-generator.<your-subdomain>.workers.dev`

---

## 7. Connect Cloudflare Pages

### Step 7.1: Create Pages Project
1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com) → **Workers & Pages**
2. Click **Create application** → **Pages** → **Connect to Git**

### Step 7.2: Select Repository
1. Authorize GitHub access
2. Select your `infinity-blog` repository

### Step 7.3: Configure Build
- **Framework preset**: Astro
- **Build command**: `npm run build`
- **Build output directory**: `dist`

### Step 7.4: Deploy
Click **Save and Deploy**. Your site will be live at:
`https://infinity-blog.pages.dev`

---

## 📋 Checklist

| Item | Status |
|------|--------|
| Cloudflare Account | ⬜ |
| Wrangler Installed | ⬜ |
| KV Namespace Created | ⬜ |
| `wrangler.toml` Updated | ⬜ |
| Gemini API Key | ⬜ |
| GitHub PAT | ⬜ |
| NewsAPI Key (Optional) | ⬜ |
| Worker Deployed | ⬜ |
| Pages Connected | ⬜ |

---

## 🆘 Troubleshooting

**"KV namespace not found"**
- Run `wrangler kv:namespace list` to verify IDs
- Ensure IDs in `wrangler.toml` match exactly

**"GitHub commit failed"**
- Verify PAT has `repo` scope
- Check `GITHUB_OWNER` and `GITHUB_REPO` in `wrangler.toml`

**"AI generation failed"**
- Verify Gemini API key is valid at [aistudio.google.com](https://aistudio.google.com)
- Check worker logs: `wrangler tail`

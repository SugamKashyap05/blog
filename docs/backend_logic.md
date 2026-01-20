# Backend Logic & Automation Design (Phase 4)

This document outlines the core logic for the **Cloudflare Worker** that powers the autonomous blog.

## 1. Content Generation Script (The Core Loop)
**File**: `workers/generator/src/index.ts`

```typescript
export default {
  async scheduled(event, env, ctx) {
    // 1. Check Rotation Schedule
    const currentHour = new Date().getHours();
    const config = await env.KV.get("ROTATION_CONFIG", "json");
    const task = config.schedule.find(t => t.time === currentHour); // e.g., "Tech"

    if (!task) return; // Not a scheduled hour

    // 2. Fetch Source Material
    const trends = await fetchTrends(task.category);
    const story = findFreshStory(trends, await env.KV.get("HISTORY_JSON"));

    if (!story) {
        console.log("No new stories found.");
        return; 
    }

    // 3. Generate Content (Details in Section 3)
    const article = await generateArticle(story, task.focus, env.AI_API_KEY);

    // 4. Validate & Failsafe
    if (!validateArticle(article)) {
        console.error("AI output invalid, skipping publish.");
        return;
    }

    // 5. Publish (Commit to Git)
    await publishToGitHub(article, env.GITHUB_TOKEN);

    // 6. Update History
    await updateHistory(story.id, article.slug, env.KV);
  }
}
```

## 2. Prompt Templates
**Strategy**: Separate system prompts for structure vs. style to ensure consistent frontmatter but varied tone.

```typescript
const PROMPTS = {
  Tech_News: `
    You are a witty tech journalist. Write a blog post about this news item: {context}.
    Title: Catchy, click-worthy but not clickbait.
    Tone: Professional but accessible.
    Structure: Markdown with Frontmatter.
    Frontmatter fields: title, slug, description, tags, category="Tech".
  `,
  Motivation_Quote: `
    You are a stoic philosopher. Pick a quote about "{topic}" and write an analysis.
    Tone: Reflective, deep, inspiring.
  `,
  Internal_Linking: `
    Here are the titles/slugs of the last 10 posts: {recentPosts}.
    Select 2 that are most relevant to the current topic and include them in the 'relatedPosts' frontmatter array.
  `
};
```

## 3. Slug Generation & Uniqueness
**Function**: `generateSlug(title)`
1.  **Normalize**: Lowercase, remove special chars, replace spaces with hyphens.
2.  **Date Prefix**: Append `YYYY-MM-DD-` to ensure basic freshness.
3.  **Check**: Query GitHub API for file existence `src/content/blog/${slug}.md`.
4.  **Resolve**: If exists, append `-v2` and retry.

## 4. Auto-Tagging & Keywords
**Logic**: 
Ask the LLM to extract 5 keywords.
Use a **Fixed Taxonomy** validation:
-   Fetch `allowedTags` from `config/tags.json`.
-   Map LLM suggestions to the allowed list using fuzzy matching (e.g., "AI Tools" -> "Artificial Intelligence").
-   Create new tags only if confidence is high (>0.9).

## 5. Publishing Logic (Git API)
Instead of cloning the repo (slow/impossible in Workers), use the **GitHub REST API**.

```typescript
async function publishToGitHub(article, token) {
  const path = `src/content/blog/${article.frontmatter.slug}.md`;
  const content = btoa(article.fullMarkdown); // Base64 encode

  await fetch(`https://api.github.com/repos/user/repo/contents/${path}`, {
    method: 'PUT',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify({
      message: `Auto-publish: ${article.frontmatter.title}`,
      content: content,
      branch: 'main'
    })
  });
}
```

## 6. Regeneration & Failsafes
**API Endpoint**: `POST /api/regenerate`
Triggers a manual run for a specific topic if a scheduled run fails.

**Failsafe Logic**:
-   **Validation**: Check if `description` length > 50 chars, `title` exists, and body > 300 words.
-   **Rollback**: If validation fails, log the `raw_output` to a KV "Failed_Generations" list for manual inspection, but DO NOT commit to Git.

## 7. Meta Description & SEO
**Auto-Summary**: 
If the LLM's generated description is too long (>160 chars), truncate it at the last complete word or ask LLM for a "Twitter-sized summary".

**Internal Linking**:
Fetch `listing.json` (a lightweight map of all recent post slugs) from the repo before generation. Pass this context to the LLM to insert `[Link Text](/blog/old-slug)` naturally in the body.

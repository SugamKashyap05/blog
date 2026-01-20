# Testing & QA Strategy (Phase 8)

## 1. Unit Testing (Backend/Worker)
**Framework**: `Vitest` (Fast, native ESM support for Workers).

**Key Test Cases**:
*   `generator.test.ts`:
    *   **Slug Uniqueness**: Mock GitHub API response => Verify `v2` suffix logic.
    *   **Prompt Formatting**: Verify correct variable injection into templates.
*   **Failsafe Logic**:
    *   Mock short/invalid AI response => Verify `validateArticle()` returns `false`.
    *   Mock API failure => Verify error is caught and `publishToGitHub()` is NOT called.

```typescript
// Example: Validating Article Logic
test('should reject articles with short descriptions', () => {
  const article = { frontmatter: { description: 'Too short' } };
  expect(validateArticle(article)).toBe(false);
});
```

## 2. SEO & Metadata Validation (CI)
**Tool**: `lhci` (Lighthouse CI) or custom Node script parsing build output.

**Pipeline Step**:
After `npm run build` (Astro), run a validator script:
1.  Scan `dist/**/*.html`.
2.  Assert `<title>` exists and length < 60.
3.  Assert `<meta name="description">` exists and length > 50.
4.  Assert Microdata/JSON-LD is valid via `schema-dts`.

## 3. Prompt Template Testing (Dry Run)
**Script**: `scripts/test-prompts.js`
*   Iterates through all categories in `config/rotation.json`.
*   Sends a "Dry Run" request to Gemini (cost: minimal).
*   **Verification**: Doesn't publish, but logs the output for manual "Vibe Check" (Tone, Formatting).

## 4. Robots & Sitemap Verification
*   **Automated**: Check `dist/sitemap-index.xml` and `dist/robots.txt` existence.
*   **Logic**: Ensure `robots.txt` allows `User-agent: *` and points to the sitemap.

## 5. Cron Failure Simulation
**Chaos Testing**:
*   **Scenario**: "AI API Down".
    *   Action: Set `AI_API_KEY` to invalid in test env.
    *   Expectation: Worker logs error, does not crash info loop, does not commit junk.
*   **Scenario**: "GitHub API Rate Limit".
    *   Action: Mock 429 response.
    *   Expectation: Exponential backoff or skip to next run.

## 6. Visual Regression & Mobile Testing
*   **Tool**: Playwright.
*   **Checks**:
    *   Visit Homepage on iPhone 12 Viewport.
    *   Verify Nav Drawer opens.
    *   Verify Text doesn't overflow horizontally.
*   **Perf Budget**: Assert `index.html` < 50kb (Gzipped).

## 7. Automated Lighthouse Audits
**GitHub Action**: `treosh/lighthouse-ci-action`
*   **Gate**: Fail build if SEO < 100 or Accessibility < 90.
*   **Report**: Upload artifacts to GitHub Actions summary.

## 8. QA Checklist (Launch & Maintenance)
- [ ] **Indexing**: Submit sitemap to GSC. Inspect 3 URLs.
- [ ] **Favicon**: Verify visibility in SERP.
- [ ] **Analytics**: Verify "Realtime View" in Cloudflare when visiting site.
- [ ] **Dark Mode**: Toggle system theme, verify instant switch without flash.
- [ ] **Images**: Verify `width` and `height` attributes on all AI images (CLS prevention).

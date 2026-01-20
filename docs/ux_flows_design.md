# UX & User Flows Design (Phase 6)

## 1. Zero-Interaction Admin Experience
**Goal**: The "Admin" should never log in.
*   **Status Updates**: Reported via Telegram/Discord Webhook (e.g., "Published: [Title] - [URL]").
*   **Intervention**: If a post needs deletion, the Admin simply deletes the `.md` file in GitHub Mobile App. The build pipeline handles the 404.
*   **Config**: All tuning (prompts, schedules) happens via JSON files in the repo.

## 2. Reading Experience (Typography & Spacing)
**Stack**: Tailwind Typography (`prose`).
*   **Font Size**: Base 18px (up from standard 16px) for better readability.
*   **Line Height**: `relax` (1.625) property.
*   **Line Length**: Max 65-75 chars (`max-w-prose`).
*   **Spacing**: Generous vertical rhythm using `space-y-6`.

## 3. Lazy Loading Strategy
*   **Images**: Astro's `<Image />` component natively handles lazy loading & WebP conversion.
*   **Third-Party Scripts**: Defer everything (Analytics, Ads) until `requestIdleCallback`.
*   **Content**: "Load More" button (instead of infinite scroll) to prevent footer inaccessibility.

## 4. Auto-Generated Table of Contents (TOC)
*   **Logic**: Parse Markdown H2/H3 headers during build (Remark plugin).
*   **UX**:
    *   **Desktop**: Sticky sidebar on the right.
    *   **Mobile**: Collapsible details/summary block at the top "In this article...".

## 5. Reading Time Estimation
*   **Algorithm**: `Words / 200 = Minutes`.
*   **Implementation**: Computed at build time and injected into frontmatter as `readingTime`.
*   **Display**: "5 min read" under the title.

## 6. Error Handling Pages (Smart 404)
*   **Design**: Don't just say "Not Found".
*   **Content**: "Oops, this page took a day off. Check out these popular reads instead:"
*   **Logic**: Display 3 "Sticky/Featured" posts on the 404 page to reduce bounce rate.

## 7. Accessibility (A11y) First
*   **Contrast**: Check standard text against WCAG AA (e.g., Slate-600 on White is safe).
*   **Semantic HTML**: Use `<article>`, `<nav>`, `<aside>`, `<footer>`.
*   **ARIA**: `aria-label` on icon-only buttons (like Theme Toggle).
*   **Reduced Motion**: Respect `prefers-reduced-motion` for animations.

## 8. Web Vitals Optimization (CLS, LCP, INP)
*   **CLS (Layout Shift)**: Pre-reserve space for images (aspect-ratio). No dynamic ads pushing content down.
*   **LCP (Largest Contentful Paint)**: Title & Date text is readable instantly (system fonts). Featured image is eager-loaded above fold.
*   **INP (Interaction to Next Paint)**: Zero-JS navigation (MPA approach is faster than heavy hydration SPAs here).

## 9. Auto-Related Posts
*   **Logic**: "TF-IDF" lite implementation at build time.
    *   Find posts with overlapping tags.
    *   Score matches.
    *   Display "Read Next" cards at the bottom of the article.

## 10. Exit-Intent & Retention
*   **Strategy**: Non-intrusive "Read More" trigger.
*   **Trigger**: When user scrolls 80% of the page.
*   **Element**: Slide-in "Toast" notification (bottom right): "Next: [Related Article Title]".
*   **No Popups**: Prevents CLS issues and annoyance.

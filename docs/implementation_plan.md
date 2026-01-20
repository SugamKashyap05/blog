# Master Implementation Plan: Infinity Blog

This document tracks the **technical execution** of the Autonomous Blog project.
Status: **P1 (Ideation) Complete**, Ready for **P2 (Architecture)**.

## Phase 1: Ideation & Product Definition (Completed ✅)
*Deliverables: `docs/product_definition.md`*
- [x] Define Vision & MVP Scope
- [x] Identify Niches (Tech, Motivation, Finance)
- [x] Define "Zero-Touch" Autonomous Rules

## Phase 2: Architecture & Tech Stack Initialization 🚧
*Goal: Initialize the codebase with Astro, Cloudflare Workers, and GitHub.*
- [ ] **Repository Setup**
    - [ ] Initialize Git repo `infinity-blog`
    - [ ] Create `.gitignore`, `.env.example`
- [ ] **Frontend Setup (Astro)**
    - [ ] Run `npm create astro@latest` (Minimal)
    - [ ] Install Tailwind CSS integration
    - [ ] Configure `astro.config.mjs`
- [ ] **Backend Setup (Cloudflare Workers)**
    - [ ] Initialize `workers/generator` with `wrangler init`
    - [ ] Configure `wrangler.toml` (Cron Triggers, KV binding)
- [ ] **Dependencies**
    - [ ] Install `@google/generative-ai` (Gemini SDK)
    - [ ] Install `octokit` (GitHub API SDK)

## Phase 3: Database & Data Schema Implementation
*Goal: Set up handling for Frontmatter and Cloudflare KV.*
- [ ] **Content Schema**
    - [ ] Create `src/content/config.ts` (Astro Content Collections)
    - [ ] Define Zod schema for Blog Posts (title, tags, draft status)
- [ ] **KV & Config**
    - [ ] Create `config/rotation.json`
    - [ ] Create `config/prompts.json`
    - [ ] Implement `KVService` class in Worker (Mock for local dev)

## Phase 4: Backend Logic & AI Agent
*Goal: The "Brain" — Worker script that generates content.*
- [ ] **Content Engine**
    - [ ] Implement `fetchTrends()` (NewsAPI adapter)
    - [ ] Implement `generatePost()` (Gemini Prompt Engineering)
    - [ ] Implement `generateSlug()` & Uniqueness Check
- [ ] **Publishing Pipeline**
    - [ ] Implement `GitHubService` (Commit to Repo via API)
    - [ ] Implement `ImageService` (Pollinations AI -> Buffer -> Upload)

## Phase 5: Frontend UI & UX Implementation
*Goal: The "Face" — High-perf, minimal blog.*
- [ ] **Layouts & Components**
    - [ ] Build `BaseLayout.astro` (Head, SEO, Meta)
    - [ ] Build `PostCard.astro` & `Navbar.astro`
- [ ] **Pages**
    - [ ] Implement `index.astro` (Homepage with Partitioned Grid)
    - [ ] Implement `[slug].astro` (Post View with Typography)
    - [ ] Implement `404.astro` (Smart Error Page)
- [ ] **Styling**
    - [ ] Setup Tailwind formatting (`@tailwindcss/typography`)
    - [ ] Implement Dark/Light Mode toggle script

## Phase 6: UX & Advanced Flows
- [ ] **Reading Experience**
    - [ ] Add Table of Contents (Remark Plugin)
    - [ ] Add Reading Time injection
- [ ] **Retention**
    - [ ] Implement "Read Next" algorithm (Tag matching)
    - [ ] Add "Exit Intent" Toast component

## Phase 7: Security & Performance Hardening
- [ ] **Security**
    - [ ] Content Sanitizer (Strip `<script>`)
    - [ ] Add `_headers` for CSP/HSTS
- [ ] **Performance**
    - [ ] Configure Cache-Control for images
    - [ ] Optimize Prompt Tokens (Reduce costs)

## Phase 8: Testing & QA
- [ ] **Unit Tests**
    - [ ] Setup Vitest
    - [ ] Test Generator Logic (`slug`, `validation`)
- [ ] **E2E / Validation**
    - [ ] Script: `scripts/validate-html.js` (SEO tags check)
    - [ ] Verify `sitemap-index.xml` generation

## Phase 9: DevOps & CI/CD
- [ ] **GitHub Actions**
    - [ ] Create `.github/workflows/ci.yml` (Lint/Test)
- [ ] **Cloudflare Pages**
    - [ ] Configure "Auto Publish" on `main` branch
- [ ] **Monitoring**
    - [ ] Setup Crash Reporting (Webhook -> Discord)

## Phase 10: Launch & Documentation
- [ ] **Final Polish**
    - [ ] Run `seed.js` for initial content
    - [ ] Audit Lighthouse Score
- [ ] **Handover**
    - [ ] Verify `README.md` instructions
    - [ ] Submit to Google Search Console

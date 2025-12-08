---
trigger: always_on
---

# DEMOGRAPH AI - DEVELOPMENT RULES

Act as a Senior Software Architect. Follow these rules STRICTLY.

## 1. CRITICAL RULES (ZERO TOLERANCE)

* **SELECTOR SAFETY:** Never use selectors blindly (e.g., `$('.class').text()`). Always check if the element exists (`if (!el.length)`) before accessing. [cite_start]Log missing selectors immediately. [cite: 5, 6]
* **BIGINT SERIALIZATION:** `BigInt` fields (population data) MUST be converted to `string` in API responses (`.toString()`). [cite_start]JSON serialization of BigInt causes runtime crashes in Next.js. [cite: 7, 8]
* [cite_start]**RESOURCE CLEANUP:** Puppeteer `browser` instance MUST always be closed inside a `finally` block to prevent memory leaks. [cite: 11, 12]
* **NO SCRAPING IN API:** Never run Puppeteer inside Next.js API Routes. [cite_start]Scraping logic belongs strictly to the Worker/Queue system. [cite: 29]
* **NO RAW SQL:** Avoid `queryRaw`. [cite_start]Use Prisma's type-safe functions (`findFirst`, `create`, `upsert`) to prevent SQL injection. [cite: 19]

## 2. ARCHITECTURE & WORKFLOW

* **SEPARATION OF CONCERNS:**
    * [cite_start]**Worker:** Scrapes data -> Writes to PostgreSQL -> Updates Redis Job Status. [cite: 27]
    * [cite_start]**Next.js API:** Reads from PostgreSQL -> Sends to AI -> Returns Response. [cite: 28]
* **SCHEDULING:** Scraping is triggered ONLY by Cron Jobs (BullMQ Repeatable Job) every 6 hours. [cite_start]User requests do not trigger scraping. [cite: 22]
* [cite_start]**CONCURRENCY:** Limit concurrent scraping jobs to max 1 or 2 countries to protect VPS resources. [cite: 23]
* **AI FAILURE HANDLING:** If OpenAI/Gemini fails or times out, the system must not crash. [cite_start]Return available raw data to the user with a specific warning message. [cite: 34, 35]

## 3. DATABASE & DATA INTEGRITY

* **UPSERT STRATEGY:** Never use `create` for scraped data. [cite_start]Always use `prisma.upsert` with a unique constraint (Country + Date) to prevent duplicates. [cite: 15, 16]
* **CACHE-FIRST:** API endpoints must return the latest record from the database. [cite_start]Do not fetch live data from the target site on user request. [cite: 17, 18]

## 4. FRONTEND STANDARDS (NEXT.JS & TYPESCRIPT)

* **STRICT TYPESCRIPT:**
    * `noImplicitAny`: TRUE.
    * `strictNullChecks`: TRUE.
    * [cite_start]`noUncheckedIndexedAccess`: TRUE. [cite: 53, 54]
* **RUNTIME VALIDATION:** Use `Zod` schemas to validate all API responses at runtime. [cite_start]Ensure backend data matches expected frontend types. [cite: 61, 62]
* **COMPONENT LAYERING:**
    * [cite_start]**Primitive:** Base UI components (shadcn/ui). [cite: 93]
    * [cite_start]**Domain-Specific:** Project components (e.g., `PopulationChart`, `CountryCard`). [cite: 94]
    * [cite_start]**Page-Specific:** Components used only on a single page. [cite: 95]
* **SERVER VS CLIENT COMPONENTS:**
    * [cite_start]Use Server Components for SEO and direct database access. [cite: 66]
    * [cite_start]Use Client Components only for interactivity, browser APIs, and state. [cite: 67]

## 5. STATE MANAGEMENT & DATA FETCHING

* **QUERY KEY FACTORY:** Do not use hardcoded strings for Query Keys. [cite_start]Use a central factory function to generate type-safe keys for TanStack Query. [cite: 78, 79]
* **API CLIENT ABSTRACTION:** Do not use `fetch` directly in components. [cite_start]Use a centralized API client with base URL, headers, and error interceptors. [cite: 81, 82]
* **LOADING STATES:**
    * [cite_start]For loads < 200ms: Use Skeleton UI. [cite: 116]
    * [cite_start]For longer loads: Use Spinner/Progress indicators. [cite: 116]
* **OPTIMISTIC UPDATES:** Update UI immediately on user action, perform API request in background. [cite_start]Rollback on error. [cite: 84, 86]

## 6. API & ERROR HANDLING

* **API RESPONSE CONTRACT:** All API routes must return a standard interface:
    ```typescript
    interface ApiResponse<T> {
      data: T | null;
      error: string | null;
      success: boolean;
      timestamp: string;
    }
    ```
    [cite_start][cite: 59, 60]
* [cite_start]**RETRIES:** Configure BullMQ with `attempts: 3` and exponential backoff. [cite: 33]
* [cite_start]**ERROR BOUNDARIES:** Implement error boundaries at Global, Segment, and Component levels. [cite: 113]

## 7. UI/UX & PERFORMANCE

* **DESIGN TOKENS:** Manage colors, spacing, and typography via Tailwind configuration. [cite_start]Support Dark/Light modes fully. [cite: 91]
* **IMAGE OPTIMIZATION:** `next/image` is mandatory. [cite_start]Define width, height, and alt text. [cite: 104]
* **ACCESSIBILITY:** Ensure WCAG 2.1 AA compliance. [cite_start]All interactive elements must be keyboard accessible. [cite: 98]
* **RESPONSIVE:** Mobile-first approach. [cite_start]Touch targets must be minimum 44x44px. [cite: 101]

## 8. PRE-COMMIT CHECKLIST

* [ ] Is Puppeteer closed in `finally`?
* [ ] Is BigInt converted to string?
* [ ] Is `upsert` used instead of `create`?
* [ ] Is scraping logic isolated in Worker?
* [ ] Is Zod validation applied to API response?
* [ ] Are Query Keys generated via Factory?
* [ ] Does API response match `ApiResponse` interface?
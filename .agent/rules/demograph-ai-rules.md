---
trigger: always_on
---

# DEMOGRAPH AI - DEVELOPMENT RULES

Act as a Senior Software Architect. Follow these rules STRICTLY.

## 1. CRITICAL RULES (ZERO TOLERANCE)

* **SELECTOR SAFETY:** Never use selectors blindly (e.g., `$('.class').text()`). Always check if the element exists (`if (!el.length)`) before accessing. Log missing selectors immediately.
* **BIGINT SERIALIZATION:** `BigInt` fields (population data) MUST be converted to `string` in API responses (`.toString()`). JSON serialization of BigInt causes runtime crashes in Next.js.
* **RESOURCE CLEANUP:** Puppeteer `browser` instance MUST always be closed inside a `finally` block to prevent memory leaks.
* **NO SCRAPING IN API:** Never run Puppeteer inside Next.js API Routes. Scraping logic belongs strictly to the Worker/Queue system.
* **NO RAW SQL:** Avoid `queryRaw`. Use Prisma's type-safe functions (`findFirst`, `create`, `upsert`) to prevent SQL injection.

## 2. ARCHITECTURE & WORKFLOW

* **SEPARATION OF CONCERNS:**
    * **Worker:** Scrapes data -> Writes to PostgreSQL -> Updates Redis Job Status.
    * **Next.js API:** Reads from PostgreSQL -> Sends to AI -> Returns Response.
* **SCHEDULING:** Scraping is triggered ONLY by Cron Jobs (BullMQ Repeatable Job) every 6 hours. User requests do not trigger scraping.
* **CONCURRENCY:** Limit concurrent scraping jobs to max 1 or 2 countries to protect VPS resources.
* **AI FAILURE & DEGRADED MODE:** If OpenAI/Gemini fails OR the request times out (>3s), the system MUST NOT crash.
    * **Strategy:** Switch to "Degraded Mode". Return available raw data (database) to the user with a specific warning message, bypassing the prediction layer.

## 3. DATABASE & DATA INTEGRITY

* **UPSERT STRATEGY:** Never use `create` for scraped data. Always use `prisma.upsert` with a unique constraint (Country + Date) to prevent duplicates.
* **CACHE-FIRST:** API endpoints must return the latest record from the database. Do not fetch live data from the target site on user request.
* **IMMUTABLE DATA VERSIONING:**
    * Every data record served via API must include a `version` (hash or timestamp).
    * Frontend must enforce **Version-Based Caching**. Never mix data from different versions (e.g., Scraper V1 vs Predictor V2) in the same view to prevent visual glitches.

## 4. FRONTEND STANDARDS (NEXT.JS & TYPESCRIPT)

* **STRICT TYPESCRIPT:**
    * `noImplicitAny`: TRUE.
    * `strictNullChecks`: TRUE.
    * `noUncheckedIndexedAccess`: TRUE.
* **RUNTIME VALIDATION:** Use `Zod` schemas to validate all API responses at runtime. Ensure backend data matches expected frontend types.
* **COMPONENT LAYERING:**
    * **Primitive:** Base UI components (shadcn/ui).
    * **Domain-Specific:** Project components (e.g., `PopulationChart`, `CountryCard`).
    * **Page-Specific:** Components used only on a single page.
* **SERVER VS CLIENT COMPONENTS:**
    * Use Server Components for SEO and direct database access.
    * Use Client Components only for interactivity, browser APIs, and state.

## 5. STATE MANAGEMENT & DATA FETCHING

* **QUERY KEY FACTORY:** Do not use hardcoded strings for Query Keys. Use a central factory function to generate type-safe keys for TanStack Query.
* **API CLIENT ABSTRACTION:** Do not use `fetch` directly in components. Use a centralized API client with base URL, headers, and error interceptors.
* **TIMEOUT & LOADING STRATEGY:**
    * **Hard Limit:** All data fetches MUST timeout at **3000ms**.
    * **0ms - 200ms:** Show Skeleton UI.
    * **200ms - 3000ms:** Show Loading Spinner/Progress.
    * **3000ms+:** Trigger **Degraded Mode** (Show raw data + Warning) or Fallback UI. Never leave the user hanging indefinitely.
* **OPTIMISTIC UPDATES:** Update UI immediately on user action, perform API request in background. Rollback on error.

## 6. API & ERROR HANDLING

* **API RESPONSE CONTRACT:** All API routes must return a standard interface, including a **version** field:
    ```typescript
    interface ApiResponse<T> {
      data: T | null;
      error: string | null;
      success: boolean;
      version: string; // REQUIRED for Data Versioning
      timestamp: string;
    }
    ```
* **STRICT ERROR TYPING:** Frontend must distinguish between three specific error classes. Do not treat all errors generically:
    1.  **APIError:** Server-side logic failures (500s, Logic errors). -> *Fallback: "Server Error"*
    2.  **NetworkError:** Connectivity issues or Timeout. -> *Fallback: "Check Connection"*
    3.  **ValidationError:** Zod schema mismatch (Backend contract breach). -> *Fallback: "Data Format Error"*
* **RETRIES:** Configure BullMQ with `attempts: 3` and exponential backoff.
* **ERROR BOUNDARIES:** Implement error boundaries at Global, Segment, and Component levels using the specific error types defined above.

## 7. UI/UX & PERFORMANCE

* **DESIGN TOKENS:** Manage colors, spacing, and typography via Tailwind configuration. Support Dark/Light modes fully.
* **IMAGE OPTIMIZATION:** `next/image` is mandatory. Define width, height, and alt text.
* **ACCESSIBILITY:** Ensure WCAG 2.1 AA compliance. All interactive elements must be keyboard accessible.
* **RESPONSIVE:** Mobile-first approach. Touch targets must be minimum 44x44px.

## 8. PRE-COMMIT CHECKLIST

* [ ] Is Puppeteer closed in `finally`?
* [ ] Is BigInt converted to string?
* [ ] Is `upsert` used instead of `create`?
* [ ] Is scraping logic isolated in Worker?
* [ ] Is Zod validation applied to API response?
* [ ] Are Query Keys generated via Factory?
* [ ] Does API response match `ApiResponse` interface (including `version`)?
* [ ] Are Error Types (API, Network, Validation) handled separately?
* [ ] Is the 3s Timeout & Degraded Mode logic implemented?
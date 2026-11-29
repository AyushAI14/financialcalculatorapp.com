# Blog UI & Editorial Formatting Standard (`financialcalculatorapp.com`)

> Mandatory formatting and UI quality rules for all existing and automated future guides in `src/content/blog/` and `src/pages/blog/`. Enforced automatically by `scripts/verify-blog-ui.mjs` (`npm run test:blog-ui` / `npm run qa`).

## 1. Zero LaTeX & Zero Programmer Math Gibberish
- **Never use LaTeX delimiters or commands:** No `$$...$$`, `$x$`, `\text{...}`, `\frac{...}`, `\times`, `\cdot`, `\implies`, or `\sum`. Astro renders markdown directly without KaTeX.
- **Never use programmer underscore variables:** Never write `L_0`, `F_TILA`, `i_apr`, `r_nom`, `B_k`, `n_rem`, `PMT_0`, or `SWR_adj`. Always write human-readable labels (**Loan Amount**, **TILA Prepaid Charges**, **Monthly APR Rate**, **Nominal Annual Rate**, **Remaining Months**).
- **Never use raw caret exponents (`^`) in prose or formulas:** Use clean Unicode superscripts (`²`, `³`, `ⁿ`, `ᵗ`, `⁻ⁿ`, `¹²`) or HTML `<sup>...</sup>` tags (`(1 + Rate)<sup>n × Years</sup>`).
- **Never wrap ordinary dollar figures or percentages in backticks:** Write `$400,000` or `**$400,000**` and `6.50%` or `**6.50%**` in normal typography. Reserve inline backticks strictly for physical calculator keycaps (`[CPT]`, `[PMT]`, `[2nd] [AMORT]`, `[g] [12÷]`).

## 2. Mobile-First Tables & Diagrams (360px Phone Standard)
- **Never use 80-column ASCII art boxes** (`====`, `──►`, `┌──`, `├──`, `└──`). They wrap and clip into unreadable fragments on phones.
- **Replace pipeline diagrams with clean Markdown comparison tables** (`Approach | Key Metric | Why It Matches or Distorts`), which automatically transform into stacked mobile cards on screens `< 640px` via `src/pages/blog/[slug].astro`.
- **Keep table cell text concise:** Avoid multi-line code snippets inside table cells so mobile cards remain crisp and scannable.

## 3. Callouts, Formula Cards & Layout Rules
- **No GitHub alert tags (`[!TIP]`, `[!NOTE]`, `[!WARNING]`):** Astro does not parse GitHub alert extensions; start blockquotes with bold prose headings (`> **Formula — ...**` or `> ### Test Your Exact Numbers...`).
- **Mid-article tool callouts:** Use standard `blockquote` sections—automatically styled as `--note-surface` action cards with `--input-accent` left borders.
- **Tag pills & header metadata:** Must use `flex-wrap` in `src/pages/blog/[slug].astro` and `src/pages/blog/index.astro` so nothing overflows horizontally on narrow mobile viewports.

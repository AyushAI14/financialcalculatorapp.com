---
title: "RMD Calculator Formula: IRS Life Expectancy Table & Inherited IRA Math"
description: "Calculate exact RMDs using IRS Table III, II, and I, avoid the April 1 double-RMD tax bomb, and model Inherited IRA 10-year rules."
pubDate: 2026-12-01
author: "Quantitative Finance & Modeling Review Board"
tags: ["rmd calculator", "irs rmd table", "inherited ira", "retirement", "secure act 2.0"]
---

You check your Traditional IRA on December 1, 2026, see a balance of **$600,000** after a 20% market rally, and divide by the Age-73 IRS Uniform Lifetime factor (**26.5**). You withdraw **$22,641.51** to satisfy your first Required Minimum Distribution before the December 31 deadline. Weeks later, your tax preparer flags a costly mistake: your RMD is not calculated on your December 1 live balance—it is locked to your **prior December 31, 2025 closing balance of $500,000**. Your legally required distribution was **$18,867.92**. You voluntarily pulled out **$3,773.58** more than required, permanently removing that capital from tax-deferred compounding and triggering unnecessary ordinary income tax—and worse, pushing your Modified Adjusted Gross Income (MAGI) closer to a Medicare IRMAA surcharge cliff.

The opposite error is far harsher. Suppose you turn 73 in 2026 and delay your first RMD until **April 1, 2027**, or inherit a parent's **$500,000** IRA and skip annual withdrawals under the mistaken belief that the 10-year rule lets you wait until Year 10. Deferring your first RMD forces **two mandatory distributions into 2027** (**$39,652.24** instead of **$20,000.00**), while missing an annual Inherited IRA distribution under IRS final regulations triggers a **25% federal excise tax penalty** (**$4,716.98** on an **$18,867.92** shortfall, reduced to **10%** or **$1,886.79** only if corrected within two years on Form 5329).

Mastering the **RMD formula**, the three distinct **IRS life expectancy tables** (Table III, Table II, and Table I), and the **SECURE Act 2.0** timing rules lets you audit any custodian's calculation to the penny and eliminate both excise penalties and avoidable tax-bracket spikes.

---

## 1. The Exact RMD Formula & SECURE Act 2.0 Starting Ages

Every Required Minimum Distribution across Traditional IRAs, SEP IRAs, SIMPLE IRAs, and Traditional 401(k)/403(b) plans obeys one statutory ratio defined in IRS Publication 590-B:

> **Formula — Required Minimum Distribution (RMD)**  
> **Annual RMD ($)** = Prior-Year Dec 31 Account Balance ÷ IRS Distribution Period (Divisor)  
> **Implied Withdrawal Rate (%)** = 1 ÷ IRS Distribution Period  
> **Shortfall Excise Penalty** = 25% × (Required RMD − Actual Withdrawn by Dec 31) *(10% if corrected within 2 years via Form 5329)*

### SECURE Act 2.0 Mandatory Start Ages

Your birth year determines the exact calendar year in which your first RMD obligation begins—known as your **First Distribution Calendar Year**:

| Birth Year Cohort | Statutory RMD Starting Age | First Distribution Calendar Year | Absolute First-Year Deadline | Subsequent Annual Deadlines |
| :--- | :--- | :--- | :--- | :--- |
| **Born 1950 or earlier** | Age 72 (or 70½ pre-2020) | Already in RMD phase | Passed | December 31 each year |
| **Born 1951 – 1959** | **Age 73** | Year you turn 73 (e.g., 2026 for 1953 births) | **April 1** of the year after turning 73 | December 31 each year |
| **Born 1960 or later** | **Age 75** | Year you turn 75 (begins in 2033 for 1958+ cohort shift; 2035 for 1960 births) | **April 1** of the year after turning 75 | December 31 each year |
| **Roth IRA Owners** | None (Exempt) | Lifetime RMDs never apply | N/A | N/A (Roth 401(k) also exempt starting 2024) |

*(Note: Because of how Congress drafted the 1959 vs. 1960 statutory transition, anyone born in **1959** starts at **Age 73** in 2032, while anyone born in **1960** starts at **Age 75** in 2035.)*

### Why Standard Estimates Fail: Miscalculation Pipeline vs. Exact IRS Pipeline

| Pipeline Step | Common Estimator / User Error | Mathematically Exact IRS Method | Impact on $500,000 Benchmark IRA |
| :--- | :--- | :--- | :--- |
| **1. Valuation Snapshot** | Uses current mid-year or Dec 1 balance (**$600,000**) | Locks to **prior Dec 31 closing value** (**$500,000**) plus any Dec 31 outstanding rollovers in transit | Eliminates **$3,773.58** over-withdrawal at Age 73 |
| **2. Table Selection** | Uses Uniform Table III (**26.5**) for all married owners and beneficiaries | Routes to **Table II** (**29.5**) if sole spouse is >10 yrs younger; routes to **Table I subtract-one** for Inherited IRAs | Cuts Age-73 RMD by **10.17%** (**$1,918.77**) with a 15-year-younger spouse |
| **3. First-Year Timing** | Defers Age-73 RMD to **April 1, 2027** thinking it saves a year of tax | Takes first RMD before **Dec 31, 2026** so Year 1 and Year 2 never stack into one tax return | Prevents **$39,652.24** double-RMD taxable income spike in 2027 |
| **4. Multi-Year Growth** | Assumes 3.77% withdrawal shrinks the IRA immediately | Models **(Prior Balance − RMD) × (1 + Growth)** against a falling divisor each year | Shows balance actually **peaking at $519,742.90 (Age 80)** at 5% return |
| **5. Plan Aggregation** | Pools 401(k) and IRA balances and takes one combined check from the IRA | Aggregates **Traditional/SEP/SIMPLE IRAs together**, but computes and withdraws **each 401(k) separately** | Avoids automatic **25% penalty** on the untouched 401(k) RMD |

---

## 2. Complete IRS Uniform Lifetime Table III & Multi-Year RMD Schedule

For virtually all unmarried account owners, married owners whose spouse is within 10 years of their age, and married owners whose spouse is older, the IRS mandates **Uniform Lifetime Table III** (updated under Treasury Regulations effective 2022 and retained under SECURE Act 2.0).

Below is the **IRS RMD factor table** from Age 72 to Age 100 paired with our live **[RMD Calculator](/retirement/rmd-calculator-2026/)** default simulation: **$500,000** starting balance at **Age 73**, **5.0% annual portfolio return**, and a **22% marginal tax bracket**.

| Owner Age | IRS Table III Divisor | Implied Withdrawal % (1 ÷ Divisor) | Benchmark Start Balance (5% Growth) | Mandatory Annual RMD | Est. Federal Tax (22%) | Net After-Tax Payout | Ending Balance |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **72** | 27.4 | 3.65% | *(Pre-RMD for 1951+ births)* | — | — | — | — |
| **73** | **26.5** | **3.77%** | $500,000 | **$18,868** | $4,151 | $14,717 | $505,189 |
| **74** | **25.5** | **3.92%** | $505,189 | **$19,811** | $4,358 | $15,453 | $509,646 |
| **75** | **24.6** | **4.07%** | $509,646 | **$20,717** | $4,558 | $16,160 | $513,375 |
| **76** | 23.7 | 4.22% | $513,375 | **$21,661** | $4,766 | $16,896 | $516,300 |
| **77** | 22.9 | 4.37% | $516,300 | **$22,546** | $4,960 | $17,586 | $518,441 |
| **78** | 22.0 | 4.55% | $518,441 | **$23,566** | $5,184 | $18,381 | $519,620 |
| **79** | 21.1 | 4.74% | $519,620 | **$24,627** | $5,418 | $19,209 | **$519,743** *(Peak)* |
| **80** | **20.2** | **4.95%** | **$519,743** | **$25,730** | $5,661 | $20,069 | $518,714 |
| **82** | 18.5 | 5.41% | $516,575 | **$27,923** | $6,143 | $21,780 | $513,084 |
| **85** | **16.0** | **6.25%** | $501,948 | **$31,372** | $6,902 | $24,470 | $494,105 |
| **88** | 13.7 | 7.30% | $473,570 | **$34,567** | $7,605 | $26,962 | $460,953 |
| **90** | **12.2** | **8.20%** | $446,482 | **$36,597** | $8,051 | $28,546 | $430,379 |
| **95** | **8.9** | **11.24%** | $349,396 | **$39,258** | $8,637 | $30,621 | $325,645 |
| **100** | 6.4 | 15.63% | *(Continues to Age 120: 2.0)* | — | — | — | — |

*(Table values rounded to the nearest dollar to match the multi-year schedule output in our RMD Calculator; exact cents are retained internally during each iteration.)*

### The Divisor-Compression Compounding Paradox

Notice a counterintuitive mathematical pattern in that schedule: even while taking every mandatory withdrawal, a **$500,000** IRA earning **5.0%** **grows for seven consecutive years**, peaking at **$519,742.90** entering Age 80!

Why? Because `(1 − Withdrawal Rate) × (1 + Growth Rate)` exceeds `1.0` until the implied withdrawal rate crosses the net inflection threshold of `Growth ÷ (1 + Growth)` = `0.05 ÷ 1.05` = **4.7619%**. At Age 79, the Table III withdrawal rate is **4.74%** (`1 ÷ 21.1`), so the portfolio still inches higher; at **Age 80**, the divisor tightens to **20.2** (**4.95%**), finally tipping the account into net principal drawdown. Yet because the divisor continues shrinking faster than the balance declines, your **mandatory taxable RMD more than doubles**—climbing from **$18,867.92** at Age 73 to **$39,257.93** at Age 95 (**+108.1%**), delivering **$766,205.98** in cumulative taxable distributions by Age 97.

That escalating tax wave in your 80s is precisely why retirees model partial [Roth vs. Traditional IRA Conversions](/compare/roth-vs-traditional-ira/) between retirement and Age 73—moving money out of the 22%–24% bracket early shrinks the denominator-driven RMD surge later.

---

## 3. Three Mathematical Traps That Trigger Penalties or Tax Spikes

### Trap 1: The First-Year April 1 "Double-RMD" Tax Bomb

The IRS grants a one-time grace period for your **very first RMD**: if you turn 73 in 2026, you can delay your 2026 RMD until **April 1, 2027**. However, your **second RMD** (for 2027) is *not* deferred—it remains due by **December 31, 2027**.

Even worse, IRS Publication 590-B **does not reduce your December 31, 2026 account balance** by the deferred 2026 distribution when computing your 2027 RMD. Assuming a **6.0%** return in 2026 on a **$500,000** IRA:

* **Take 2026 RMD in 2026:** You withdraw **$18,867.92** in 2026. Remaining capital grows 6% to **$510,000.00** on Dec 31, 2026. Your 2027 RMD ($510,000 ÷ 25.5) is **$20,000.00**.
* **Defer 2026 RMD to April 1, 2027:** Your untouched **$500,000** grows 6% to **$530,000.00** on Dec 31, 2026. In 2027, you must withdraw **$18,867.92** (by April 1) *plus* $530,000 ÷ 25.5 = **$20,784.31** (by Dec 31)—for **$39,652.24** of ordinary RMD income in a single tax year (**+98.3%** higher than **$20,000.00**!).

Unless your 2026 earned income is dramatically higher than your 2027 income (for example, you retired mid-2026 after a high salary or large bonus), deferring your first RMD almost always backfires by stacking two RMDs onto Social Security, exposing up to 85% of benefits to tax and triggering Medicare IRMAA surcharges.

### Trap 2: Missing the Younger-Spouse Table II Arbitrage

If your **sole primary beneficiary** for the entire distribution year is your spouse, and that spouse is **more than 10 years younger than you**, you do **not** use Table III. You use **IRS Joint and Last Survivor Table II** (Publication 590-B, Appendix B).

* **Example (Age 73 Owner, Age 58 Spouse — 15 Years Younger):**
  * **Table III Divisor:** **26.5** → $500,000 ÷ 26.5 = **$18,867.92** (**3.774%**)
  * **Table II Divisor:** **29.5** → $500,000 ÷ 29.5 = **$16,949.15** (**3.390%**)
  * **Annual Mandatory Reduction:** **$1,918.77** (**10.17%** lower mandatory withdrawal in Year 1).

### Trap 3: The Non-Spouse Inherited IRA 10-Year Rule & Annual Subtract-One Math

Under **IRS Final Regulations (Treasury Decision 10001)**, non-spouse designated beneficiaries (such as adult children) inheriting a Traditional IRA are governed by two diverging pipelines depending on whether the original owner died **before** or **on/after** their **Required Beginning Date (RBD)**:

1. **Owner Died *Before* RBD:** **No annual RMDs** are required in Years 1–9, but **100%** of the account must be emptied by **December 31 of Year 10**.
2. **Owner Died *On or After* RBD:** You face **both** requirements—you **must take annual RMDs in Years 1 through 9** *and* liquidate **100% of the remaining balance in Year 10**.

Crucially, Inherited IRA annual RMDs do **not** use Uniform Table III. They use **Single Life Expectancy Table I** for your age in the year *after* the owner's death, and then **subtract 1.0** each subsequent year (non-recalculating):

> **Formula — Non-Spouse Inherited IRA Annual Divisor (Post-RBD Death)**  
> **Year 1 Divisor** = IRS Table I Factor for Beneficiary's Age in Year Following Death  
> **Year t Divisor (Years 2–9)** = Year 1 Divisor − (t − 1)  
> **Year 10 Mandatory Distribution** = 100% of Remaining Balance by December 31 of Year 10

Look at what happens if a **50-year-old** child (Year 1 Table I factor = **36.2**) inherits a **$500,000** IRA earning **6.0%** annually and takes **only the minimum** each year:

| Distribution Year | Table I Subtract-One Divisor | Minimum RMD % | Start Balance (6% Growth) | Mandatory Annual Minimum | Ending Balance |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Year 1 (Age 50)** | 36.2 | 2.76% | $500,000 | **$13,812** | $515,359 |
| **Year 2 (Age 51)** | 35.2 | 2.84% | $515,359 | **$14,641** | $530,761 |
| **Year 5 (Age 54)** | 32.2 | 3.11% | $561,488 | **$17,438** | $576,694 |
| **Year 9 (Age 58)** | 28.2 | 3.55% | $620,808 | **$22,014** | **$634,721** |
| **Year 10 (Cliff)** | *10-Year Rule Deadline* | **100.00%** | **$634,721** | **$634,721** | **$0** |

Taking only the bare minimum triggers a **$634,721.38 taxable lump-sum cliff** in Year 10—catapulting most working earners from the 22%–24% bracket straight into the 35%–37% top federal bracket. Replacing minimum-only withdrawals with a **level 10-year annuity drawdown** (**$67,933.98/year** assuming end-of-year withdrawals at 6.0%) keeps every dollar distributed smoothly across lower marginal brackets while still satisfying every annual Table I minimum!

---

> ### Test Your Exact RMD & Multi-Year Tax Schedule Now (100% Private)
>
> Stop estimating your December 31 withdrawal with static age charts or risking a 25% IRS shortfall penalty. Enter your prior December 31 balance, birth year, account type, estimated portfolio return, and tax bracket into our **[Interactive RMD Calculator](/retirement/rmd-calculator-2026/)**—100% private in-browser math, SECURE Act 2.0 age rules, lifetime charts, and one-click CSV export.

---

## 4. Step-by-Step Practical Workflow: Calculate & Audit Any RMD

Follow these exact methods to compute your own RMD, verify your custodian's number, or engineer a level 10-year Inherited IRA liquidation schedule.

### Method A: Compute Your Multi-Year Schedule in Our RMD Calculator
1. Open the **[RMD Calculator](/retirement/rmd-calculator-2026/)**.
2. Enter your **Account Balance (Prior Dec 31)** exactly as shown on last year's December 31 Form 5498 or year-end statement (e.g., $500,000).
3. Enter your **Birth Year** (to lock in SECURE Act 2.0 Age 73 vs. Age 75 eligibility) and **Your Age (End of Year)**.
4. Select your **Retirement Account Type** (Traditional IRA, 401(k)/403(b), SEP/SIMPLE IRA, or Inherited IRA) and toggle **Spouse Beneficiary Status** if your sole spouse is more than 10 years younger.
5. Set **Est. Annual Growth** (e.g., 5.0%) and **Est. Tax Bracket** (e.g., 22%), then click **Export Schedule to CSV** to archive your year-by-year ledger.

### Method B: TI BA II Plus Keystrokes (Level 10-Year Inherited IRA Drawdown)
To find the exact level annual end-of-year withdrawal that empties a **$500,000** Inherited IRA over 10 years at **6.0%** growth on the **[TI BA II Plus Emulator](/emulators/ti-ba-ii-plus-cfa-online/)** (make sure `P/Y = 1` and `C/Y = 1`—review our **[P/Y and C/Y Setup Guide](/blog/what-is-p-y-on-financial-calculator/)** if your numbers diverge):
1. `[2nd]` `[P/Y]` `1` `[ENTER]` `[2nd]` `[QUIT]` (enforces annual compounding).
2. `[2nd]` `[CLR TVM]` (clears stale registers).
3. `10` `[N]` | `6` `[I/Y]` | `500000` `[PV]` | `0` `[FV]`
4. `[CPT]` `[PMT]` → Displays **`-67,933.98`** (withdraw **$67,933.98** each December 31 for 10 years to smoothly empty the account and beat the Year-10 cliff).

### Method C: HP 12C RPN Keystrokes (Level 10-Year Inherited IRA Drawdown)
Verify the exact same smoothed liquidation schedule on the **[HP 12C Emulator](/emulators/hp-12c-rpn-online/)**:
1. `[f]` `[FIN]` `[f]` `[REG]` (clears financial registers and ensures `END` mode).
2. `10` `[n]` | `6` `[i]` | `500000` `[PV]` | `0` `[FV]`
3. `[PMT]` → Displays **`-67,933.98`**.

*(To project how long a standard retiree's overall portfolio survives alongside Social Security, pair this schedule with our **[Retirement Planner](/retirement/planner/)** and **[Social Security Calculator](/retirement/social-security/)**.)*

---

## 5. RMD Edge-Case & Troubleshooting Matrix

| Symptom / Edge Case | Root Cause | Exact IRS Rule & Fix | Companion Tool |
| :--- | :--- | :--- | :--- |
| **Still working at age 73 with an active 401(k)** | **Still-Working Exception** (IRC §401(a)(9)(C)) | If you do **not** own >5% of the company, you can delay 401(k) RMDs from your *current* employer until April 1 after retiring—but **Traditional IRAs and old 401(k)s still require RMDs** at 73 | [401(k) Calculator](/retirement/401k-paycheck-impact/) |
| **Multiple Traditional IRAs + one old 401(k)** | **Asymmetric Aggregation Rules** | Compute each Traditional/SEP/SIMPLE IRA RMD separately and withdraw the **combined total from any one IRA**; **401(k) RMDs cannot be aggregated** with IRAs and must come out of each plan | [RMD Calculator](/retirement/rmd-calculator-2026/) |
| **Rollover check was in transit on Dec 31** | **Outstanding Rollover Rule** | If a 60-day rollover or transfer left Account A on Dec 28 and hit Account B on Jan 4, **add the in-transit amount back** to Account B's Dec 31 balance | [TVM Calculator](/finance/tvm/) |
| **Missed RMD deadline by mistake** | **IRC §4974 Shortfall Penalty** | Take the missed RMD immediately, file **Form 5329** within the 2-year correction window to cut the penalty from **25% to 10%**, and attach a reasonable-cause letter requesting a full waiver | [Retirement Planner](/retirement/planner/) |
| **Want to shrink future RMDs at age 70+** | **Qualified Charitable Distribution (QCD)** | Starting at age **70½**, transfer up to the annual IRS QCD limit directly from an IRA to a qualified 501(c)(3) charity—satisfying your RMD **with $0 added to AGI or IRMAA** | [IRA Comparison](/compare/roth-vs-traditional-ira/) |

---

## 6. Frequently Asked Questions (Featured Snippet Guide)

### What is the exact formula to calculate my RMD?
Your Required Minimum Distribution formula is **Prior-Year December 31 Account Balance ÷ IRS Distribution Period (Divisor)**. For example, if your Traditional IRA closed at **$500,000** on December 31 of last year and you turn **73** this year, divide **$500,000** by the IRS Uniform Lifetime Table III divisor of **26.5** to get an exact mandatory withdrawal of **$18,867.92** (**3.774%**).

### What is the RMD percentage at age 73 and age 75 under the IRS Uniform Lifetime Table?
Under IRS Publication 590-B Uniform Lifetime Table III, the divisor at **age 73** is **26.5**, which equals **3.77%** (`1 ÷ 26.5`). At **age 75**, the divisor is **24.6**, which equals **4.07%** (`1 ÷ 24.6`). The mandatory withdrawal percentage rises every year as your life-expectancy divisor drops—reaching **4.95%** at age 80 (**20.2**), **6.25%** at age 85 (**16.0**), and **8.20%** at age 90 (**12.2**).

### Do non-spouse Inherited IRAs require annual RMDs under the 10-year rule?
**Yes, if the original owner died on or after their Required Beginning Date (RBD).** Under IRS Final Regulations (**TD 10001**), non-spouse designated beneficiaries inheriting after the owner's RBD must take **annual RMDs in Years 1 through 9** using **Single Life Expectancy Table I** (subtracting 1.0 from the divisor each year) *and* empty **100% of the remaining balance by December 31 of Year 10**. If the owner died *before* their RBD, no annual RMDs apply in Years 1–9, though the Year-10 full-liquidation deadline still applies.

### What is the IRS penalty for missing an RMD in 2026?
Under SECURE Act 2.0, failing to withdraw your full RMD by **December 31** triggers a **25% federal excise tax penalty** on the unwithdrawn shortfall—not on your whole IRA balance. If you withdraw the missed amount and file **Form 5329** within the **two-year correction window**, the penalty automatically drops to **10%** (and may be waived entirely if you submit a reasonable-cause explanation).

### Can I take my 401(k) RMD out of my Traditional IRA instead?
**No.** While you can sum the RMDs across multiple **Traditional, SEP, and SIMPLE IRAs** and pull the total from a single IRA, IRS rules strictly forbid cross-aggregating employer plans. Each **401(k)** RMD must be withdrawn from that specific 401(k) plan, and **403(b)** RMDs can only be aggregated with other 403(b) accounts.

---

## Next Steps: Build Your Distribution & Tax Strategy

Use our interconnected retirement suite to lock in your exact numbers before the December 31 deadline:
* Model your current RMD, younger-spouse Table II adjustment, and 25-year drawdown curve in the **[RMD Calculator](/retirement/rmd-calculator-2026/)**.
* Compare how pre-tax 401(k) compounding interacts with future mandatory withdrawals in our **[401(k) Tax Savings & Longevity Guide](/blog/how-much-401k-reduces-taxes-pays-monthly-lasts/)** and **[401(k) Calculator](/retirement/401k-paycheck-impact/)**.
* Stress-test early retirement withdrawal horizons and inflation-adjusted targets in our **[Coast FIRE Formula & Inflation Guide](/blog/coast-fire-calculator-formula-and-inflation-math/)** and **[Traditional vs. Roth IRA Comparison](/compare/roth-vs-traditional-ira/)**.

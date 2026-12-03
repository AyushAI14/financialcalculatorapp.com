---
title: "Amortization Schedule with Fixed Monthly Payment: Formula & Extra Principal Math"
description: "Calculate exact fixed-payment amortization schedules, principal-vs-interest crossover, extra payment curtailment math, and 365/360 day-count drift."
pubDate: 2026-11-30
author: "Quantitative Finance & Modeling Review Board"
tags: ["amortization schedule", "loan calculator", "mortgage calculator", "extra payments", "loan math"]
---

You close on a **$300,000** 30-year fixed loan at **6.50%** and lock in a fixed monthly principal-and-interest payment of **$1,896.20**. Fifteen years later—at payment **180**, the exact calendar midpoint of your loan—you pull up your servicer statement expecting to owe around **$150,000**. Instead, your remaining balance reads **$217,678.77**. You have written **$341,316.00** in checks over 180 months, yet only **$82,321.23 (27.44%)** of your original debt is gone while **$258,994.77** vanished into interest. Worse, when you run a commercial or auto loan in a generic spreadsheet, your statement interest in a 31-day month comes out **$54.17 higher** than the formula predicted—and your final payment on Month 360 is **$1,900.91** instead of **$1,896.20**.

Nothing broke in the bank's accounting ledger. You just collided with **front-loaded declining-balance amortization**, **cent-rounding residual drift**, and **day-count convention mismatches** (`30/360` vs. `Actual/365` vs. `365/360`).

Understanding how an **amortization schedule with a fixed monthly payment** allocates every dollar between interest and principal—and how extra curtailment payments mathematically compress that curve—lets you audit any lender statement to the penny and cut six figures of lifetime interest without refinancing.

---

## 1. The Fixed-Payment Amortization Formula (Why Month 180 Is Not 50% Paid Off)

A fixed-payment amortizing loan solves a **present value of an ordinary annuity** equation so that a single level payment extinguishes both principal and periodic interest by the final period.

> **Formula — Fixed Monthly Payment & Period-by-Period Split**  
> **Monthly Rate** = Annual Nominal Rate ÷ 12 *(e.g., 0.065 ÷ 12 = 0.00541667)*  
> **Total Months (n)** = Loan Term in Years × 12 *(360 for a 30-year loan)*  
> **Fixed Monthly Payment** = (Loan Principal × Monthly Rate) ÷ [ 1 − (1 + Monthly Rate)⁻ⁿ ]  
> **Month k Interest** = Prior Remaining Balance × Monthly Rate  
> **Month k Principal** = Fixed Monthly Payment − Month k Interest  
> **New Remaining Balance** = Prior Remaining Balance − Month k Principal

### Why the Equity Curve Is Back-Loaded

In Month 1 of a **$300,000** loan at **6.50%**, you owe interest on the entire **$300,000** balance:
* **Month 1 Interest:** $300,000 × (0.065 ÷ 12) = **$1,625.00** (**85.70%** of your $1,896.20 payment)
* **Month 1 Principal:** $1,896.20 − $1,625.00 = **$271.20** (**14.30%** of your payment)
* **Ending Balance:** $300,000 − $271.20 = **$299,728.80**

Because Month 1 reduces your principal by only **$271.20**, Month 2's interest drops by just **$1.47** ($271.20 × 0.00541667), freeing **$1.47** more for principal. That snowball accelerates exponentially, but it stays underwater for nearly two decades: on a 30-year 6.50% loan, your **principal-greater-than-interest crossover** does not occur until **Month 233** (Year 19, Month 5), when principal hits **$949.69** versus **$946.51** in interest.

### Worked Benchmark: $300,000 Fixed Loan at 6.50% (360 Months)

| Payment Month | Monthly Payment | Interest Portion | Principal Portion | Remaining Balance | Cumulative Interest |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Month 1** | $1,896.20 | $1,625.00 (85.7%) | $271.20 (14.3%) | $299,728.80 | $1,625.00 |
| **Month 12 (Year 1)** | $1,896.20 | $1,608.40 (84.8%) | $287.80 (15.2%) | $296,646.88 | $19,401.28 |
| **Month 60 (Year 5)** | $1,896.20 | $1,523.20 (80.3%) | $373.00 (19.7%) | $280,833.26 | $94,605.26 |
| **Month 84 (Year 7)** | $1,896.20 | $1,471.57 (77.6%) | $424.63 (22.4%) | $271,249.21 | $130,530.01 |
| **Month 120 (Year 10)** | $1,896.20 | $1,380.41 (72.8%) | $515.79 (27.2%) | $254,329.14 | $181,873.14 |
| **Month 180 (Year 15)** | $1,896.20 | $1,182.96 (62.4%) | $713.24 (37.6%) | $217,678.77 | $258,994.77 |
| **Month 233 (Crossover)** | $1,896.20 | $946.51 (49.9%) | $949.69 (50.1%) | $173,791.39 | $315,541.58 |
| **Month 240 (Year 20)** | $1,896.20 | $909.91 (48.0%) | $986.29 (52.0%) | $166,997.98 | $322,085.98 |
| **Month 300 (Year 25)** | $1,896.20 | $532.35 (28.1%) | $1,363.85 (71.9%) | $96,915.68 | $365,775.68 |
| **Month 360 (Final)** | $1,900.91 | $10.24 (0.5%) | $1,890.67 (99.5%) | $0.00 | $382,636.71 |

Notice two critical realities in that table:
1. **The Month 84 Balloon Trap:** If this loan carried a **7-year balloon** on a 30-year amortization schedule, you would still owe **$271,249.21** at Month 84 despite having paid **$159,280.80** in total payments.
2. **The Month 360 Cent-Rounding Residual:** The exact unrounded annuity payment is **$1,896.204070**. Rounding down by **$0.004070** per month leaves a tiny unpaid principal tail that compounds over 359 months, forcing the final payment to settle at **$1,900.91** (**+$4.71**).

---

## 2. Why Statements Discrepancies Happen: 30/360 vs. Actual/365 vs. 365/360

When your actual loan statement does not match a textbook **amortization schedule with fixed monthly payment**, the culprit is almost always **day-count convention drift** rather than a calculation error.

| Amortization Method | Monthly Interest Formula | Month 1 Interest ($300k @ 6.50%, 31-Day Month) | Effective Nominal Rate | Where You Encounter It |
| :--- | :--- | :--- | :--- | :--- |
| **30/360 (Standard Fixed)** | Balance × (Annual Rate ÷ 12) | **$1,625.00** | 6.5000% | Conventional, FHA, VA residential mortgages |
| **Actual/365 (Simple Daily)** | Balance × Annual Rate × (Actual Days ÷ 365) | **$1,656.16** (+$31.16) | 6.5000% (timing shifts) | Auto loans, personal loans, student loans, HELOCs |
| **365/360 (Bank Method)** | Balance × Annual Rate × (Actual Days ÷ 360) | **$1,679.17** (+$54.17) | **6.5903%** (+9.03 bps) | Commercial real estate, SBA, business lines of credit |
| **Unrounded vs. Cent-Rounded** | Rounded to $0.01 per cycle vs. float64 | $1,625.00 (identical M1; +$4.71 at M360) | 6.5000% | Final payoff statement reconciliation |

Under **Actual/365** daily simple interest, paying 5 days late on an auto or personal loan accrues 36 days of interest instead of 31—shrinking that month's principal reduction and pushing your final payoff higher even though your monthly payment stayed fixed (for a complete breakdown of auto lender daily accrual, 45-day deferred payment drift, and extra-payment savings, see our [Simple Car Loan Calculator & Extra Payment Math Guide](/blog/simple-car-loan-calculator-extra-payment-interest-math/)). Under the commercial **365/360** convention, charging `Actual Days ÷ 360` across a 365-day year quietly inflates your stated **6.50%** rate into an effective **6.5903%** annual rate.

---

## 3. Extra Principal Curtailment Math: Monthly vs. Annual Lump Sums

When you add **extra principal** to a fixed monthly payment, your contracted payment stays locked—every extra dollar goes **100% to principal**, skipping the interest waterfall and erasing future compounding cycles from the back end of the schedule.

Using our **$300,000** at **6.50%** benchmark (**$382,636.71** baseline lifetime interest):

* **Strategy A — $250/Month Extra Principal (Every Month from Month 1):**
  * **Payoff Month:** **Month 262** (21.83 years) — **98 months (8.17 years) saved**
  * **Total Lifetime Interest:** **$262,297.69**
  * **Total Interest Saved:** **$120,339.02**
* **Strategy B — $3,000/Year Annual Extra Payment (Every 12th Month):**
  * **Payoff Month:** **Month 264** (22.00 years) — **96 months (8.00 years) saved**
  * **Total Lifetime Interest:** **$266,583.79**
  * **Total Interest Saved:** **$116,052.92**

Both strategies commit the exact same **$3,000/year** in extra cash, yet **monthly curtailment beats annual curtailment by $4,286.10 in saved interest**. Why? Because waiting 12 months to drop $3,000 lets the lender charge **6.50%** annual interest on those unreduced intra-year balances for 11 extra months every single year.

If your goal is to **lower your required monthly payment** rather than shorten your payoff date, extra principal alone will not do it—you must request a formal re-amortization, which we detail in our [Mortgage Recast Calculator & Re-Amortization Guide](/blog/mortgage-recast-calculator-formula-and-refinance-math/).

> ### Test Your Exact Numbers in Seconds
> Stop guessing how much interest your extra payments will erase or when your loan crosses the 50% principal threshold. Run your exact loan amount, rate, term, and monthly, annual, or one-time extra payments in our **[Interactive Amortization Schedule Calculator](/loan/amortization-extra-payments/)**—100% private, instant charts, and one-click CSV export for Excel or Google Sheets.

---

## 4. Step-by-Step Practical Workflow: Verify Any Amortization Schedule

Follow this exact 4-step workflow to build, audit, or verify an amortization schedule by hand, in our web calculator, or on a CFA/finance exam calculator.

### Method A: Using the Interactive Web Calculator (Fastest + CSV Export)
1. Open the [Amortization Schedule Calculator](/loan/amortization-extra-payments/).
2. Enter your **Loan Amount** (e.g., $300,000), **Annual Interest Rate** (6.50%), and **Loan Term** (30 years).
3. Under **Extra Payments**, test your curtailment plan—Monthly Extra ($250), Annual Extra ($3,000), or a One-Time Lump Sum—and inspect the **Months Saved** and **Interest Saved** KPIs.
4. Click **Export CSV** to download the full 360-row month-by-month ledger for your records or tax prep.

### Method B: TI BA II Plus Keystrokes (`[2nd] [AMORT]`)
Verify any single month or multi-year range on the [TI BA II Plus Emulator](/emulators/ti-ba-ii-plus-cfa-online/) (ensure `P/Y = 12`, `C/Y = 12`—see our [P/Y and C/Y Guide](/blog/what-is-p-y-on-financial-calculator/) if your numbers look off):
1. `[2nd] [CLR TVM]`
2. `360` `[N]` | `6.5` `[I/Y]` | `300000` `[PV]` | `0` `[FV]`
3. `[CPT] [PMT]` → Displays **`-1,896.20`**
4. `[2nd] [AMORT]` → Set `P1 = 1` `[ENTER] [↓]`, `P2 = 180` `[ENTER] [↓]`
5. Scroll down to read:
   * `BAL = 217,678.77`
   * `PRN = -82,321.23`
   * `INT = -258,994.77`

### Method C: HP 12C RPN Keystrokes (`[f] [AMORT]`)
Verify the exact same Year-15 snapshot on the [HP 12C Emulator](/emulators/hp-12c-rpn-online/):
1. `[f] [FIN]` `[f] [REG]`
2. `300000` `[PV]` | `6.5` `[g] [12÷]` | `30` `[g] [12×]` | `0` `[FV]`
3. `[PMT]` → Displays **`-1,896.20`**
4. `180` `[f] [AMORT]` → Displays **`-258,994.77`** (cumulative interest); press `[x⇄y]` to see **`-82,321.23`** (cumulative principal), then `[RCL] [PV]` to see **`217,678.77`** (remaining balance).

---

## 5. Troubleshooting & Edge-Case Reference Matrix

| Symptom / Discrepancy | Root Cause | Mathematical Fix | Relevant Calculator |
| :--- | :--- | :--- | :--- |
| **Extra payment didn't lower next month's bill** | Servicer applied funds as **curtailment** (shortens term) or **paid-ahead suspense** | Instruct servicer: *"Apply to principal only"* or request a **recast** | [Amortization Schedule](/loan/amortization-extra-payments/) |
| **Monthly interest is higher in 31-day months** | Loan uses **Actual/365** or **365/360** simple daily interest instead of `30/360` | Replace `Rate ÷ 12` with `Rate × (Actual Days ÷ 360 or 365)` | [Loan Calculator](/loan/calculator/) |
| **Escrow bill rose even on a "fixed" mortgage** | Property taxes and homeowners insurance are **variable**, not part of P&I | Separate P&I ($1,896.20) from monthly T&I escrow | [Mortgage Calculator](/loan/biweekly-mortgage-payoff/) |
| **Final payment differs by $1 to $10** | Cumulative **cent-rounding residual** from rounding PMT to $0.01 | Set final month's principal equal to `Prior Balance` | [Amortization Schedule](/loan/amortization-extra-payments/) |
| **TI BA II Plus gives wrong PMT** | `P/Y` or `C/Y` left at `1` instead of `12`, or calculator in `BGN` mode | Set `[2nd] [P/Y] 12 [ENTER]` and verify `END` mode | [TI BA II Plus](/emulators/ti-ba-ii-plus-cfa-online/) |

---

## 6. Frequently Asked Questions (Featured Snippet Guide)

### How do you calculate an amortization schedule with a fixed monthly payment?
First compute the fixed payment using **Monthly Payment = (Principal × Monthly Rate) ÷ [ 1 − (1 + Monthly Rate)⁻ⁿ ]**, where **Monthly Rate** equals your annual rate divided by 12 and **n** equals total months. Then, for each month, multiply the current balance by the monthly rate to get **Interest**, subtract Interest from the fixed payment to get **Principal**, and subtract Principal from the balance to start the next row.

### Why is so much of my fixed payment going to interest at the beginning?
Because interest each month is calculated on your **entire remaining principal balance**, not your original loan size divided evenly. On a **$300,000** 30-year loan at **6.50%**, Month 1 charges interest on all **$300,000** (**$1,625.00**), leaving only **$271.20** of your **$1,896.20** payment for principal. Principal only overtakes interest in **Month 233**.

### Does making one extra payment per year really cut years off a mortgage?
Yes. On a **$300,000** 30-year loan at **6.50%**, adding one extra **$1,896.20** payment per year (or **$158.02/month**) eliminates roughly **5 to 6 years** of payments and saves over **$80,000** in interest—and paying that extra amount **monthly** instead of once at year-end saves thousands more because it stops intra-year interest accrual immediately. Compare long-term payoff horizons in our [50-Year vs. 30-Year Mortgage Math Guide](/blog/50-year-mortgage-calculator-formula-and-equity-math/) or model your exact refinance break-even in the [Refinance Calculator](/loan/refinance/).

### What is the difference between an amortization schedule and an APR?
An amortization schedule models interest using your **contract note rate** (e.g., **6.50%**) on the principal you borrowed. Your **APR** folds upfront prepaid finance charges—such as origination fees, discount points, and mortgage insurance—into a higher effective rate as required by Regulation Z. Run both side by side in our [APR Calculator](/loan/apr/).

### How do I make sure extra payments reduce my principal instead of advancing my due date?
When submitting extra funds online or by check, explicitly select **"Apply to Principal"** (not "Advance Due Date" or "Next Payment"). If a servicer holds extra funds in a **suspense** or **paid-ahead** bucket, your principal balance does not drop on that cycle and you lose the compounding interest savings.

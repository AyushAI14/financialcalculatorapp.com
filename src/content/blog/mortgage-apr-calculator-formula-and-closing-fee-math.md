---
title: "Mortgage APR Calculator: Formula, Points & Closing Fee Math"
description: "Calculate exact Regulation Z mortgage APR, Net Amount Financed, discount point break-even, and why closing fees create hidden rate traps."
pubDate: 2026-11-29
author: "Quantitative Finance & Modeling Review Board"
tags: ["mortgage apr", "apr calculator", "mortgage calculator", "closing costs", "loan math"]
---

You are comparing two competing **30-year fixed** Loan Estimates on a **$400,000** home loan. **Lender A** pitches a headline **6.250%** interest rate with a **$2,462.87** monthly principal-and-interest payment, **$10,300** in total closing costs (including **1.50 discount points**), and a Regulation Z **Mortgage APR of 6.453%**. **Lender B** quotes a higher **6.500%** interest rate with a **$2,528.27** monthly payment, **$3,050** in closing costs (`0` points), and a **Mortgage APR of 6.529%**.

On paper, Lender A wins both comparisons—lower note rate (`6.250% < 6.500%`) and lower APR (`6.453% < 6.529%`). Yet when you plug your closing fees into a generic online **mortgage APR calculator**, it spits out **6.499%**, and your European bank comparison app flashes **6.648%**. Worse, if you sell or refinance the house in **Year 5 (Month 60)**, Lender A's true realized financing cost actually surges to **6.764%**, costing you **$2,230.86 more** in net wealth than Lender B.

Nothing is broken inside your lender's compliance engine. You are watching four separate financial-engineering rules collide: **Truth in Lending Act (Regulation Z) Net Amount Financed deductions**, **non-finance closing cost exclusions**, **nominal vs. effective annual compounding conventions**, and the **30-year amortization horizon illusion**.

---

## 1. The Regulation Z Actuarial Mortgage APR Formula

Under the U.S. Truth in Lending Act (**12 CFR § 1026.22, Appendix J**), mortgage lenders cannot calculate **APR** using a simple linear fee-averaging shortcut (`Rate + Fees ÷ Term`). Instead, Regulation Z mandates an **actuarial internal rate of return (IRR)** model that treats prepaid lender charges as an immediate reduction in the cash you actually borrow—the **Net Amount Financed (`A`)**.

### Step 1: Base Monthly Principal & Interest (`PMT`)

First, the lender computes your contractual monthly payment using the **Note Principal (`L_0`)** and the **Nominal Note Rate (`r_nom`)**:

```text
r_m = r_nom / 12
n   = Term_Years × 12

PMT = L_0 × [ r_m × (1 + r_m)^n ] / [ (1 + r_m)^n - 1 ]
```

For **$400,000** over **360 months** (`30 years`):
* **Lender A (`6.250%` note rate, `r_m = 0.00520833`):** `PMT = $2,462.87`
* **Lender B (`6.500%` note rate, `r_m = 0.00541667`):** `PMT = $2,528.27`

### Step 2: Net Amount Financed (`A`)

Next, the TILA engine subtracts only **Prepaid Finance Charges (`F_TILA`)** from the contractual loan face value:

```text
A = L_0 - F_TILA
```

In our **Lender A** quote (`$10,300` total closing costs), **`$1,850`** goes to third-party appraisal, title search, lender's title policy, and county recording—which are **excluded** from `F_TILA`. Only the **1.50 discount points (`$6,000`)** plus **`$2,450`** in lender origination, underwriting, and processing charges enter `F_TILA`:

* **Lender A `F_TILA`:** `$6,000 + $2,450 = $8,450` → **`A = $400,000 - $8,450 = $391,550`**
* **Lender B `F_TILA`:** `$0 + $1,200 = $1,200` → **`A = $400,000 - $1,200 = $398,800`**

### Step 3: Implicit Root-Solving (`i_apr` & `APR`)

There is **no closed-form algebraic equation** that isolates `i_apr` directly. Both banking compliance engines and our [APR Calculator](/loan/apr/) solve for the periodic monthly root **`i_apr`** numerically using **Newton-Raphson** or **binary bisection** until present value equals **`A`** within `10^-10` tolerance:

```text
f(i_apr) = A × i_apr - PMT × [ 1 - (1 + i_apr)^(-n) ] = 0

Mortgage APR (Regulation Z Actuarial Standard) = 12 × i_apr
```

Solving `f(i_apr) = 0` for both offers yields:
* **Lender A (`A = $391,550`, `PMT = $2,462.87`, `n = 360`):**
  `i_apr = 0.537781% / month` → **`APR = 12 × 0.537781% = 6.4534%`** (**`6.453%`**)
* **Lender B (`A = $398,800`, `PMT = $2,528.27`, `n = 360`):**
  `i_apr = 0.544075% / month` → **`APR = 12 × 0.544075% = 6.5289%`** (**`6.529%`**)

---

## 2. Deep Technical Mechanics: Why Calculators & Lenders Disagree

When borrowers try to audit a Loan Estimate's Box 5 ("Comparisons — In 5 Years / APR") against spreadsheets or third-party websites, four structural calculation bugs produce conflicting percentages.

```text
================================================================================
PIPELINE A: BROKEN / NAIVE APR WORKFLOWS (Produces +4.6 to +19.5 bps Drift)
================================================================================
  $10,300 Total Closing Costs ──┬──► Naive Divide: r + ($10,300 / $400k / 30)
                                │    ──► 6.336% (Understates by 11.7 bps)
                                │
                                ├──► All-Fee TILA Error: A = $400k - $10,300
                                │    ──► 6.499% (Overstates by +4.6 bps)
                                │
                                └──► Compounded EAR Output: (1 + i_apr)^12 - 1
                                     ──► 6.648% (EU APRC format, +19.5 bps)

================================================================================
PIPELINE B: REGULATION Z APPENDIX J ENGINE (Exact U.S. Mortgage Compliance)
================================================================================
  $10,300 Closing Costs ──► Partition Fees:
                             ├── Excluded Third-Party ($1,850 Title/Appraisal)
                             └── TILA Finance Charges ($8,450 Points + Orig.)
                                         │
                                         ▼
                        Net Financed (A) = $400,000 - $8,450 = $391,550
                                         │
                                         ▼
             Bisection / Newton-Raphson Solve on n = 360, PMT = $2,462.87:
                        $391,550 = $2,462.87 × [1 - (1 + i_apr)^-360] / i_apr
                                         │
                                         ▼
                i_apr = 0.537781%/mo ──► 12 × i_apr = 6.453% Headline APR
                [Valid ONLY if held full 360 months; Year-5 IRR = 6.764%]
================================================================================
```

### Mechanics 1: Nominal U.S. APR (`12 × i_m`) vs. Effective Annual Rate (`EAR`)

Notice a critical divergence in global financial standards:
* **U.S. Truth in Lending Act (Regulation Z)** defines Mortgage APR as the **nominal annual rate**: `12 × i_apr` (**`6.453%`** for Lender A).
* **EU Mortgage Credit Directive (APRC)** and **U.S. Truth in Savings (APY)** compound the periodic monthly rate annually: `EAR = (1 + i_apr)^12 - 1` (**`(1.00537781)^12 - 1 = 6.6477%`** for Lender A).

That single convention difference creates a **+19.4 basis-point gap (`6.453%` vs. `6.648%`)** on the exact same loan cash flows. Whenever you compare a U.S. Loan Estimate against an international calculator or our [Nominal vs. APR Comparison Guide](/compare/apr-vs-nominal/), confirm whether the engine reports `12 × i_m` or `(1 + i_m)^12 - 1`.

### Mechanics 2: TILA Prepaid Finance Charges vs. Non-Finance Closing Costs

Dumping **Page 2 Total Loan Costs + Other Costs (`$10,300`)** into an APR calculator overstates Lender A's APR by **+4.6 basis points (`6.499%` vs. `6.453%`)**. Under **12 CFR § 1026.4**, only charges incident to the extension of credit—fees you wouldn't pay in an all-cash purchase—reduce `Net Amount Financed`:

| Closing Cost Item | Sample Amount | Included in `F_TILA`? | Statutory Reason (12 CFR § 1026.4) |
| :--- | :--- | :--- | :--- |
| **Discount Points (1.50 pts)** | $6,000 | **Yes** | Prepaid interest paid directly to lower note rate |
| **Origination / Underwriting / Admin** | $2,450 | **Yes** | Direct lender credit charges (`Section A`) |
| **Mortgage Broker Fee** | $1,500 *(if any)* | **Yes** | Always a finance charge under TILA |
| **FHA UFMIP / Annual MIP / PMI** | Varies | **Yes** | Credit-default insurance required by lender |
| **Per-Diem Prepaid Interest** | $68.49/day | **Yes** *(w/ odd-period shift)* | Treated jointly with `t_1` shift under Appendix J |
| **Appraisal & Credit Report** | $650 | **No** | Bona fide third-party property/risk verification |
| **Title Search, Exam & Lender's Title** | $1,050 | **No** | Real-estate transaction fee excluded by § 1026.4(c)(7) |
| **Recording Fees & Transfer Taxes** | $150 | **No** | Government charges not retained by lender |
| **Tax & Hazard Insurance Escrow** | $3,200 | **No** | Borrower's ongoing property ownership obligations |

### Mechanics 3: The 10.9-Year IRR Paradox (Why Lower APR Can Still Lose)

Regulation Z's biggest mathematical blind spot is its **assumption that you keep the mortgage for all 360 months**. Amortizing `$8,450` of upfront finance charges across 30 years spreads the fee burden thin—dropping Lender A's 30-year APR to `6.453%`, comfortably below Lender B's `6.529%`.

But homeowners rarely keep one mortgage for 30 years. When you exit early at Month `k` (via sale or refinance), you must pay off the remaining principal balance `B_k` while forfeiting all unamortized discount points. The **True Realized Financing Cost (`IRR_k`)** solves:

```text
A = Σ [ PMT / (1 + i_k)^t ]  +  B_k / (1 + i_k)^k     (for t = 1 to k)
```

Look at what happens to **Lender A (`6.453%` APR)** vs. **Lender B (`6.529%` APR)** across every realistic holding period on our `$400,000` loan:

| Holding Horizon (`k`) | Lender A Balance (`B_k`) | Lender A True IRR | Lender B Balance (`B_k`) | Lender B True IRR | Net Dollar Advantage (Lender A vs. B) | Winner |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Year 1 (`k = 12`)** | $395,312.82 | **8.472%** | $395,529.10 | **6.813%** | **-$6,248.88** | Lender B |
| **Year 3 (`k = 36`)** | $385,014.60 | **7.047%** | $385,668.97 | **6.612%** | **-$4,241.11** | Lender B |
| **Year 5 (`k = 60`)** | $373,348.97 | **6.764%** | $374,443.91 | **6.573%** | **-$2,230.86** | Lender B |
| **Year 7 (`k = 84`)** | $360,134.36 | **6.645%** | $361,664.98 | **6.556%** | **-$225.51** | Lender B |
| **Month 87 (`7.25 yrs`)** | $358,058.14 | *Nominal Cost Tie* | $359,664.86 | *Nominal Cost Tie* | **$0.00** *(Nominal)* | Break-Even (Cash) |
| **Year 10 (`k = 120`)** | $336,950.85 | **6.558%** | $339,104.51 | **6.544%** | **+$2,752.05** | **TVM Tie** *(Lender B IRR lower)* |
| **Month 131 (`10.92 yrs`)** | $327,255.12 | **6.541%** | $329,767.44 | **6.541%** | **+$3,828.26** | **True IRR Break-Even** |
| **Year 15 (`k = 180`)** | $287,240.86 | **6.494%** | $290,236.56 | **6.535%** | **+$7,518.30** | Lender A |
| **Year 30 (`k = 360`)** | $0.00 | **6.453%** | $0.00 | **6.529%** | **+$16,295.19** | Lender A |

Notice three distinct break-even thresholds that most loan officers blur together:
1. **Simple Cash Payback (`110.9 months` / `9.24 years`):** `$7,250` extra TILA fees divided by `$65.40/month` P&I savings.
2. **Amortization-Adjusted Cash Break-Even (`87 months` / `7.25 years`):** Includes the fact that `6.250%` pays down principal slightly faster (`$1,530.62` lower balance by Year 7).
3. **True Time-Value-of-Money IRR Break-Even (`131 months` / `10.92 years`):** Because you surrender `$7,250` of liquid cash on Day `0`, Lender A's effective cost of capital does not beat Lender B until **Month 131**. If interest rates drop and you trigger a [Mortgage Refinance](/loan/refinance/) before Year 11, **Lender A's lower APR was a mathematical trap.**

### Mechanics 4: FHA Upfront + Monthly MIP & Odd-Days Prepaid Interest

Two more TILA inputs routinely break manual APR estimates:
1. **FHA Dual-MIP Distortion:** On a **$400,000** base FHA loan at **6.000%** (`30` years), HUD adds a **1.75% Upfront Mortgage Insurance Premium (`$7,000`)** onto the note (`$407,000` balance, `$2,440.17` P&I) *plus* **0.55% ongoing annual MIP** (`$182.12/month` in Year 1, stepping down annually with scheduled balance) for the life of the loan. Even with **`$0`** in lender origination fees, feeding all `360` P&I + MIP cash flows against the `$400,000` base loan yields an actuarial **APR of `6.709%`** (`+70.9 bps` above the note rate)—and **`6.758%`** with `$2,000` in lender fees. See how conventional PMI behaves under the Homeowners Protection Act in our [Mortgage PMI Formula Guide](/blog/understanding-mortgage-pmi/).
2. **Odd-Days Prepaid Interest (`Per-Diem` Trap):** Closing on the 5th of a month (`26` odd days before the 1st of the next month) on `$400,000` at `6.250%` (`$68.49/day`) generates **`$1,780.82`** in prepaid interest at closing. Naive calculators add `$1,780.82` to upfront fees (`A = $389,769.18`) while keeping the first payment at `t = 1`, falsely inflating APR to **`6.497%`**. Regulation Z Appendix J shifts the first payment out by `q = 26 / 30` months (`56` days total), discounting cash flows by `(1 + i_apr)^q`—which cleanly cancels the distortion back to **`6.453%`**.

---

## 3. Comprehensive Mortgage APR Edge-Case & Failure-Mode Matrix

| Edge Case / Failure Mode | Observable Symptom | Root Mathematical Cause | Governing Equation / Adjustment | Exact Engineering Fix |
| :--- | :--- | :--- | :--- | :--- |
| **All-Closing-Cost Overinclusion** | Calculator shows `6.499%` instead of `6.453%` | Subtracted title, appraisal, and escrow reserves from `L_0` | `A = L_0 - F_TILA` *(exclude § 1026.4(c)(7) 3rd-party fees)* | Include only Section A lender fees, points, MI, and broker fees |
| **Nominal APR vs. Effective EAR** | Online widget outputs `6.648%` vs. Loan Estimate `6.453%` | Compounded monthly root `(1 + i_m)^12 - 1` instead of `12 × i_m` | `APR_US = 12 × i_apr` vs. `EAR = (1 + i_apr)^12 - 1` | Use `12 × i_apr` for U.S. Regulation Z comparison |
| **Short-Horizon Point Trap** | Lower-APR loan costs `+$2,231` more at Year 5 | Points amortized over 360 mo instead of exit month `k` | `A = Σ PMT/(1+i_k)^t + B_k/(1+i_k)^k` | Compute horizon-specific IRR (`k = 60` or `84`) before buying points |
| **FHA / High-LTV Insurance Gap** | FHA `6.000%` loan carries a `6.758%` APR | Financed `1.75%` UFMIP + non-cancellable `0.55%` monthly MIP | `CashFlow_t = PMT_note + MIP_t` discounted to `BaseLoan - Fees` | Model full 360-month `P&I + MI` stream, not P&I alone |
| **Odd-Days Interest Inflation** | Closing early in month raises manual APR `+4.4 bps` | Added per-diem interest to `F_TILA` without shifting `t_1` | `A = Σ PMT / (1 + i_apr)^(t + q)` where `q = odd_days / 30` | Exclude odd-days interest when using a uniform `t = 1..n` solver |
| **ARM Index + Margin Reset** | `5/1` ARM shows APR higher than initial `5.75%` teaser | TILA blends fixed period (`60m`) + fully indexed rate (`300m`) | `A = Σ_{1..60} PMT_1/(1+i)^t + Σ_{61..360} PMT_2/(1+i)^t` | Use current Index + Margin for months `61–360` when modeling ARMs |
| **50-Year / Extended-Term Dilution** | High closing fees barely budge 50-year APR (`+11 bps`) | Longer denominator `n = 600` hides upfront dollar drag | Larger `n` shrinks `i_apr - r_nom` spread while total interest doubles | Compare total dollar finance charges (`Box 3 + 4`), never APR alone |

---

> ### Test Your Exact Mortgage APR, Points & Closing Fee Impact Now (100% Private)
> Stop guessing whether a lender's lower interest rate actually beats a zero-point offer after closing fees. Plug your exact loan principal, nominal rate, term, and TILA prepaid finance charges into our zero-tracking, in-browser **[APR Calculator](/loan/apr/)** to compute your exact Regulation Z Effective APR and Net Principal side by side—or run your full payment schedule inside the **[Mortgage Calculator](/loan/mortgage/)** and **[Amortization Schedule Calculator](/loan/amortization-schedule/)**.

---

## 4. Step-by-Step Practical Workflow: Auditing Any Mortgage Quote

Follow these 5 quantitative steps whenever you receive a **Loan Estimate (LE)** or **Closing Disclosure (CD)**.

### Step 1: Extract Exact TILA Prepaid Finance Charges (`F_TILA`) from Page 2
Open Page 2 ("Closing Cost Details") of your Loan Estimate and sum **only** the finance charges:
1. **Section A (Origination Charges):** Sum **Discount Points** (`0.25%–2.00%` of loan) + **Origination Fee** + **Underwriting / Processing / Application Fees**. *(Example: `$6,000 + $2,450 = $8,450`.)*
2. **Section B (Services You Cannot Shop For):** Add **Mortgage Broker Fees** or **Tax Service / Flood Certification** only if lender-retained; **exclude** Appraisal and Credit Report.
3. **Section C (Services You Can Shop For):** Exclude Title Insurance, Title Search, Settlement/Closing Agent, and Survey fees.
4. **Section F & G (Prepaids & Initial Escrow):** Exclude property tax reserves, homeowners insurance, and odd-days per-diem interest (when using uniform-period calculators).

### Step 2: Compute Net Amount Financed (`A`) and Monthly `PMT`
Subtract `F_TILA` from your contractual loan amount `L_0`:
* `A = $400,000 - $8,450 = $391,550`
* Calculate exact monthly `PMT` on the **full** `$400,000` at the `6.250%` note rate (`$2,462.87/month`).

### Step 3: Verify Exact Mortgage APR on a TI BA II Plus or HP 12C
You can reproduce a bank compliance engine's Regulation Z APR to the hundredth of a percent on our [TI BA II Plus Emulator](/emulators/ti-ba-ii-plus/) or [HP 12C Emulator](/emulators/hp-12c/).

**TI BA II Plus Keystrokes (Lender A: `$400k` @ `6.250%`, `$8,450` TILA Fees, `30` Yrs):**
1. Press `[2nd] [CLR TVM]`. Confirm `[2nd] [P/Y]` is set to `12 [ENTER]` and `C/Y = 12` *(check our [`P/Y` vs. `C/Y` setup guide](/blog/what-is-p-y-on-financial-calculator/) so your calculator does not mis-scale annual vs. monthly periods)*. Press `[2nd] [QUIT]`.
2. Compute contractual payment: `360 [N]`, `6.25 [I/Y]`, `400000 [PV]`, `0 [FV]`, `[CPT] [PMT]` → displays **`-2,462.87`**.
3. Overwrite `PV` with Net Amount Financed (`$391,550`): `391550 [PV]`. *(Keep `N = 360`, `PMT = -2462.87`, `FV = 0` intact.)*
4. Press `[CPT] [I/Y]` → displays **`6.4534`** (**`6.453%` Regulation Z APR**).

**HP 12C RPN Keystrokes (`[g] [12÷]` Periodic Rate Inversion):**
1. Press `[f] [FIN] [f] [4]`.
2. Compute contractual payment: `360 [n]`, `6.25 [g] [12÷]`, `400000 [PV]`, `0 [FV]`, `[PMT]` → displays **`-2,462.87`**.
3. Compute Net Amount Financed on the RPN stack: `400000 [ENTER] 8450 [-] [PV]`.
4. Solve for periodic monthly rate and annualize: `[i]` → displays **`0.5378`** (`%` per month). Press `12 [×]` → displays **`6.4534`** (**`6.453%` Mortgage APR**).

### Step 4: Run a Horizon IRR Stress-Test Before Buying Discount Points
Never pick a point-heavy loan based solely on 30-year APR. Divide the extra upfront TILA fees by the monthly payment reduction to find your **simple payback**, then multiply by **`1.20×` to `1.45×`** to estimate your **true TVM IRR break-even**:
* **Lender A vs. Lender B Simple Payback:** `$7,250 ÷ $65.40 = 110.9 months` (`9.24 years`)
* **True IRR Break-Even (`1.18×` TVM adjustment):** **`131 months` (`10.92 years`)**
* **Decision Rule:** If there is >50% probability you will sell, recast, or refinance within 10 years—including on extended terms covered in our [50-Year Mortgage Equity Math Guide](/blog/50-year-mortgage-calculator-formula-and-equity-math/) or [Mortgage Recast vs. Refinance Guide](/blog/mortgage-recast-calculator-formula-and-refinance-math/)—**reject the discount points** and choose Lender B.

### Step 5: Convert Any APR to Its True Monthly Effective Cost
When comparing a mortgage against investment hurdle rates or checking credit-line interest, convert APR back to its periodic monthly factor via **`i_m = APR ÷ 12`** (`6.4534% ÷ 12 = 0.5378%/month`), or convert to an annual compounding equivalent via **`EAR = (1 + APR/12)^12 - 1`** (`6.648%`) so you compare apples-to-apples against taxable bond or CD yields.

---

## 5. Troubleshooting & Featured Snippet FAQ

### How is mortgage APR calculated?
Mortgage APR is calculated by solving for the internal rate of return (`i_apr`) that equates your **Net Amount Financed** (`Loan Amount - TILA Prepaid Finance Charges`) to the present value of all scheduled monthly payments (`PMT`) over the full loan term (`n` months), then multiplying `i_apr × 12`. Because there is no closed-form algebraic solution, calculators use numerical root-finding (`Net Principal = PMT × [1 - (1 + i_apr)^-n] / i_apr`).

### Why is my mortgage APR higher than my interest rate?
Your mortgage APR is higher than your nominal interest rate whenever you pay **upfront finance charges**—such as discount points, lender origination fees, underwriting charges, broker fees, or mortgage insurance (PMI/MIP). Because those fees reduce the net cash you effectively borrow (`$400,000 - $8,450 = $391,550`) while your monthly payment (`$2,462.87`) is still calculated on the full `$400,000`, your effective borrowing rate rises (`6.453%` APR vs. `6.250%` note rate).

### Do all closing costs go into mortgage APR?
**No.** Under federal **Regulation Z (12 CFR § 1026.4)**, only **finance charges** incident to obtaining the loan enter the APR formula—specifically discount points, origination/underwriting fees, broker fees, and mortgage insurance. Bona fide third-party real estate closing costs such as **home appraisals, credit reports, title insurance, title searches, attorney/notary fees, recording fees, and property tax/insurance escrow reserves** are excluded.

### Should I choose a lower interest rate or a lower APR?
If you hold the mortgage for its **entire 30-year term**, a **lower APR** always minimizes your total cost of borrowing. However, if you sell or refinance early (typically within **5 to 10 years**), a loan with a **slightly higher APR and near-zero upfront fees** often yields a lower realized cost because you avoid forfeiting unamortized discount points. Always verify your exact **TVM break-even month** (`131 months` in our `$400k` 1.5-point case study).

### How do I convert APR to a monthly interest rate?
Divide the annual nominal APR by `12` (`Monthly Rate = APR ÷ 12`). For example, a **`6.453%`** mortgage APR corresponds to a **`0.5378%`** monthly effective borrowing rate (`0.064534 ÷ 12 = 0.0053778`). Note that your **actual monthly interest billed** on your mortgage statement uses your **nominal note rate ÷ 12** (`6.250% ÷ 12 = 0.5208%`), while the APR monthly rate reflects both note interest and amortized upfront fees.

---

## Next Steps: Audit Your Exact Loan Numbers

Run your own Loan Estimate through our private, client-side financial modeling tools:
* Compute Regulation Z Effective APR and Net Principal side by side in the **[APR Calculator](/loan/apr/)** and **[Nominal Rate vs. APR Guide](/compare/apr-vs-nominal/)**.
* Model exact monthly P&I payments, escrow taxes, and total interest in the **[Mortgage Calculator](/loan/mortgage/)** and **[Amortization Schedule Calculator](/loan/amortization-schedule/)**.
* Evaluate whether paying points or refinancing makes sense over your expected holding period in the **[Loan Refinance Calculator](/loan/refinance/)**, **[TI BA II Plus Emulator](/emulators/ti-ba-ii-plus/)**, and **[Time Value of Money (TVM) Calculator](/finance/tvm/)**.

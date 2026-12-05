# Product Brief

**Vision.** The money companion that helps young Nigerians understand where their money goes, plan around irregular income, and build savings habits without jargon.

**Problem.** Young Nigerians juggle allowances, salaries, side hustles, dollar gigs, family support, and high inflation. Most finance apps assume one currency, one monthly paycheck, and bank APIs that do not exist locally.

**Positioning.** Local-first, multi-currency, aware of irregular income, with an assistant that answers questions about the user's own numbers.

## Principles
1. Plain language over jargon.
2. Works with messy reality: irregular income, cash, multiple currencies.
3. Every AI answer is grounded in the user's data.
4. Privacy by default: minimum data, full export and delete.
5. Fast to log: a transaction in under 10 seconds.

## Personas
| Persona | Profile | Core need |
|---|---|---|
| Ada, 19, student | Monthly allowance, part-time gigs | Stop running out mid-month |
| Tunde, 25, freelancer | Irregular income, some USD clients | Smooth cash flow, know what is safe to spend |
| Zainab, 27, employee | Salary, rent, family support | Save for rent and an emergency fund |

## Scope (MoSCoW)
**Must (MVP):** email auth; 4-step onboarding; accounts; transactions (add/edit/delete/search/filter); categories; monthly budgets; dashboard; multi-currency with base currency; dark/light theme; Settings and Profile pages.
**Should:** CSV import; savings goals; recurring transactions; Viara assistant; data export and account deletion.
**Could:** crypto holdings (BTC, ETH, USDT, BNB, SOL); bill reminders; shared goals; Pidgin/Yoruba/Igbo/Hausa.
**Won't (v1):** live bank linking, payments, investments, lending, tax filing.

## Onboarding (4 steps, resumable)
1. About you: first name, age band (16-17, 18-24, 25-30, 31+), country.
2. Your situation: employment status, multi-select. Only "Employed full-time" and "Unemployed" are mutually exclusive.
3. Your money: base currency (NGN default), income range, pay frequency (weekly, monthly, irregular).
4. First goal and account: goal type (save, budget better, clear debt, track only) and first account.

## Key acceptance criteria
- **Onboarding:** step 4 creates profile, base currency, first account. User can leave and resume.
- **Quick add:** amount, category, account, date (default today), optional note. Currency defaults to account currency. Dashboard updates immediately.
- **Budgets:** progress amber at 80%, red at 100%. Foreign-currency spend converted to base currency.
- **Ask Viara:** answers cite computed figures. Missing data is stated, never guessed. Never presented as licensed financial advice.

## Success metrics (first 90 days)
Onboarding completion above 60%; week-1 retention above 35%; 3+ transactions per active user per week; 40%+ set a budget or goal; assistant thumbs-up above 80%.

## Open policy decision
Under-18 users: parental consent, restricted features, or 18+ only. Get legal advice before launch. Default to 18+ for the MVP if unsure.

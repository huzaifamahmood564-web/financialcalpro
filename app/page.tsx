"use client";

import Link from "next/link";
import { useCallback, useMemo, useState } from "react";

type CurrencyCode = "USD" | "PKR";
type ThemeMode = "light" | "dark";
type HookTab = "wealth" | "business" | "zakat";

interface QuickCalcLink {
  name: string;
  slug: string;
}

const AVAILABLE_CALCULATORS: QuickCalcLink[] = [
  { name: "Zakat Calculator", slug: "zakat-calculator" },
  { name: "SIP Calculator", slug: "sip-calculator" },
  { name: "Compound Interest", slug: "compound-interest-calculator" },
  { name: "Company Profit & Loss", slug: "company-profit-loss-calculator" },
  { name: "Freelancer Tax", slug: "freelancer-tax-calculator" },
  { name: "Mortgage Calculator", slug: "mortgage-calculator" },
  { name: "Loan Repayment", slug: "loan-repayment-calculator" },
  { name: "Crypto Profit", slug: "crypto-profit-calculator" },
  { name: "Crypto Gas Fee", slug: "crypto-gas-fee-calculator" },
];

export default function HomePage() {
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [currency, setCurrency] = useState<CurrencyCode>("USD");
  const [activeHook, setActiveHook] = useState<HookTab>("wealth");

  const [monthlyAmount, setMonthlyAmount] = useState<number>(300);
  const [rateOrReturn, setRateOrReturn] = useState<number>(12);
  const [horizonYears, setHorizonYears] = useState<number>(10);

  const isDark = theme === "dark";

  const formatMoney = useCallback(
    (value: number) => {
      const safe = Number.isFinite(value) ? value : 0;
      if (currency === "PKR") {
        return `Rs ${new Intl.NumberFormat("en-PK", {
          maximumFractionDigits: 0,
        }).format(safe)}`;
      }
      return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 2,
      }).format(safe);
    },
    [currency]
  );

  const hookPreview = useMemo(() => {
    const amt = Math.max(0, monthlyAmount);
    const rate = Math.max(0, rateOrReturn);
    const yrs = Math.max(1, Math.min(50, horizonYears));

    if (activeHook === "business") {
      const annualSales = amt * 12;
      const estimatedCosts = annualSales * 0.6;
      const annualNet = annualSales - estimatedCosts;
      const costPct = 60;
      return {
        badge: "Business Profit Pulse",
        headline: `If your monthly sales are ${formatMoney(
          amt
        )}, your yearly revenue reaches ${formatMoney(annualSales)}.`,
        description:
          "Track sales, direct costs, operating expenses, initial investment, and net profit margin in one structured table.",
        highlightLabel: "Estimated Annual Net (40% Margin)",
        highlightValue: formatMoney(annualNet),
        leftLabel: `Costs (${costPct}%)`,
        rightLabel: `Net Margin (${100 - costPct}%)`,
        leftPct: costPct,
        ctaText: "Open Company Profit & Loss Calculator →",
        targetSlug: "company-profit-loss-calculator",
      };
    }

    if (activeHook === "zakat") {
      const totalSavingsPool = amt * 12;
      const zakatDue = totalSavingsPool * 0.025;
      return {
        badge: "2.5% Zakat Preview",
        headline: `If your annual zakatable savings equal ${formatMoney(
          totalSavingsPool
        )}, your 2.5% Zakat estimate is:`,
        description:
          "Check your net zakatable assets against the Nisab threshold after deducting short-term liabilities.",
        highlightLabel: "Estimated Zakat Due",
        highlightValue: formatMoney(zakatDue),
        leftLabel: "Zakat (2.5%)",
        rightLabel: "Retained Wealth (97.5%)",
        leftPct: 2.5,
        ctaText: "Open Full Zakat Calculator →",
        targetSlug: "zakat-calculator",
      };
    }

    const months = yrs * 12;
    const rMonthly = rate / 100 / 12;
    const invested = amt * months;
    const futureValue =
      rMonthly === 0
        ? invested
        : amt *
          ((Math.pow(1 + rMonthly, months) - 1) / rMonthly) *
          (1 + rMonthly);
    const extraGain = Math.max(0, futureValue - invested);
    const investedPct =
      futureValue > 0
        ? Math.min(100, Math.max(5, (invested / futureValue) * 100))
        : 50;

    return {
      badge: "Wealth Growth",
      headline: `Putting aside ${formatMoney(
        amt
      )}/month for ${yrs} years adds ${formatMoney(
        invested
      )}—compounding can grow it to:`,
      description:
        "Wealth Growth shows how steady monthly savings and compound returns multiply your money over time instead of leaving cash idle.",
      highlightLabel: "Projected Maturity Value",
      highlightValue: formatMoney(futureValue),
      leftLabel: `Principal (${investedPct.toFixed(0)}%)`,
      rightLabel: `Compound Gain (+${formatMoney(extraGain)})`,
      leftPct: investedPct,
      ctaText: "Open Full SIP & Growth Calculator →",
      targetSlug: "sip-calculator",
    };
  }, [activeHook, monthlyAmount, rateOrReturn, horizonYears, formatMoney]);

  return (
    <div
      className={`relative flex min-h-screen flex-1 flex-col overflow-hidden transition-colors duration-300 ${
        isDark
          ? "bg-slate-950 text-slate-100"
          : "bg-gradient-to-b from-emerald-50/50 via-white to-cyan-50/40 text-slate-900"
      }`}
    >
      <div
        aria-hidden="true"
        className={`animate-float-orb pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full blur-3xl ${
          isDark ? "bg-emerald-500/15" : "bg-emerald-300/35"
        }`}
      />
      <div
        aria-hidden="true"
        className={`animate-float-orb pointer-events-none absolute top-40 -right-24 h-80 w-80 rounded-full blur-3xl ${
          isDark ? "bg-cyan-500/15" : "bg-cyan-300/35"
        }`}
      />

      <header
        className={`relative z-10 border-b backdrop-blur-md transition-colors duration-300 ${
          isDark
            ? "border-slate-800/90 bg-slate-950/80"
            : "border-emerald-900/10 bg-white/80"
        }`}
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">
          <Link
            href="/"
            className={`text-xl font-extrabold tracking-tight transition-transform hover:scale-105 ${
              isDark ? "text-white" : "text-slate-950"
            }`}
          >
            FinCalc<span className="text-emerald-500">Pro</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            <nav
              className={`flex flex-wrap items-center gap-5 text-sm font-medium ${
                isDark ? "text-slate-300" : "text-slate-700"
              }`}
            >
              <a
                href="#money-hook"
                className="transition-colors hover:text-emerald-500"
              >
                Wealth Growth
              </a>
              <Link
                href="/about-us"
                className="transition-colors hover:text-emerald-500"
              >
                About Us
              </Link>
              <Link
                href="/privacy-policy"
                className="transition-colors hover:text-emerald-500"
              >
                Privacy
              </Link>
              <Link
                href="/contact-us"
                className="transition-colors hover:text-emerald-500"
              >
                Contact
              </Link>
            </nav>

            <div
              role="group"
              aria-label="Choose website theme"
              className={`inline-flex rounded-lg border p-0.5 text-xs font-semibold ${
                isDark
                  ? "border-slate-700 bg-slate-900"
                  : "border-slate-300 bg-slate-100"
              }`}
            >
              <button
                type="button"
                onClick={() => setTheme("light")}
                className={`rounded-md px-3 py-1.5 transition-all ${
                  !isDark
                    ? "bg-slate-900 text-white shadow-sm"
                    : "text-slate-300 hover:bg-slate-800"
                }`}
              >
                Light
              </button>
              <button
                type="button"
                onClick={() => setTheme("dark")}
                className={`rounded-md px-3 py-1.5 transition-all ${
                  isDark
                    ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 shadow-sm"
                    : "text-slate-700 hover:bg-white"
                }`}
              >
                Dark
              </button>
            </div>

            <div
              role="group"
              aria-label="Choose currency"
              className={`inline-flex rounded-lg border p-0.5 text-xs font-semibold ${
                isDark
                  ? "border-slate-700 bg-slate-900"
                  : "border-slate-300 bg-slate-100"
              }`}
            >
              <button
                type="button"
                onClick={() => setCurrency("USD")}
                className={`rounded-md px-3 py-1.5 transition-all ${
                  currency === "USD"
                    ? "bg-emerald-600 text-white shadow-sm"
                    : isDark
                    ? "text-slate-300 hover:bg-slate-800"
                    : "text-slate-700 hover:bg-white"
                }`}
              >
                Dollars ($)
              </button>
              <button
                type="button"
                onClick={() => setCurrency("PKR")}
                className={`rounded-md px-3 py-1.5 transition-all ${
                  currency === "PKR"
                    ? "bg-emerald-600 text-white shadow-sm"
                    : isDark
                    ? "text-slate-300 hover:bg-slate-800"
                    : "text-slate-700 hover:bg-white"
                }`}
              >
                Rupees (Rs)
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="relative z-10 flex-1">
        <section className="py-14 sm:py-18">
          <div className="mx-auto max-w-5xl px-4 text-center">
            <h1
              className={`animate-hero-reveal text-4xl font-extrabold tracking-tight sm:text-6xl ${
                isDark ? "text-white" : "text-slate-950"
              }`}
            >
              Welcome to{" "}
              <span className="animate-shimmer bg-gradient-to-r from-emerald-400 via-cyan-400 to-amber-300 bg-clip-text text-transparent">
                FinCalc
              </span>
            </h1>

            <p
              className={`animate-hero-sub mx-auto mt-5 max-w-2xl text-base leading-relaxed sm:text-lg ${
                isDark ? "text-slate-300" : "text-slate-600"
              }`}
            >
              Plan smarter with instant financial projections built for everyday
              decisions. Test your numbers below in{" "}
              <strong
                className={isDark ? "text-emerald-300" : "text-emerald-700"}
              >
                Dollars ($)
              </strong>{" "}
              or{" "}
              <strong
                className={isDark ? "text-cyan-300" : "text-cyan-700"}
              >
                Rupees (Rs)
              </strong>{" "}
              and open any available calculator directly.
            </p>

            {/* Available Calculators Direct Links */}
            <div className="animate-hero-sub mt-7 flex flex-wrap items-center justify-center gap-2">
              {AVAILABLE_CALCULATORS.map((calc) => (
                <Link
                  key={calc.slug}
                  href={`/calculators/${calc.slug}?currency=${currency}&theme=${theme}`}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all hover:-translate-y-0.5 ${
                    isDark
                      ? "border-slate-800 bg-slate-900/90 text-slate-200 hover:border-emerald-400 hover:text-emerald-300"
                      : "border-slate-200 bg-white/90 text-slate-800 hover:border-emerald-600 hover:text-emerald-700"
                  }`}
                >
                  {calc.name} →
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Hook Widget */}
        <section id="money-hook" className="mx-auto max-w-5xl px-4 pb-16">
          <div
            className={`rounded-3xl border p-6 shadow-xl backdrop-blur-md transition-colors duration-300 sm:p-8 ${
              isDark
                ? "border-slate-800 bg-slate-900/80 shadow-emerald-950/20"
                : "border-emerald-900/10 bg-white/90 shadow-emerald-900/5"
            }`}
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div
                key={`${activeHook}-${currency}`}
                className="animate-hero-reveal max-w-2xl"
              >
                <span className="inline-block rounded-full bg-gradient-to-r from-amber-400 to-orange-400 px-3 py-1 text-xs font-bold text-slate-950">
                  {hookPreview.badge}
                </span>
                <h2
                  className={`mt-3 text-2xl font-bold leading-snug ${
                    isDark ? "text-white" : "text-slate-950"
                  }`}
                >
                  {hookPreview.headline}
                </h2>
                <p
                  className={`mt-2 rounded-xl border px-3.5 py-2.5 text-sm leading-relaxed ${
                    isDark
                      ? "border-slate-800 bg-slate-950/80 text-slate-300"
                      : "border-slate-200 bg-slate-50 text-slate-700"
                  }`}
                >
                  {hookPreview.description}
                </p>
              </div>

              <div
                className={`inline-flex flex-wrap rounded-xl border p-1 text-xs font-semibold ${
                  isDark
                    ? "border-slate-800 bg-slate-950"
                    : "border-slate-200 bg-slate-100"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveHook("wealth")}
                  className={`rounded-lg px-3.5 py-2 transition-all ${
                    activeHook === "wealth"
                      ? "bg-gradient-to-r from-emerald-500 to-cyan-500 font-bold text-slate-950"
                      : isDark
                      ? "text-slate-300 hover:bg-slate-800"
                      : "text-slate-700 hover:bg-white"
                  }`}
                >
                  Wealth Growth
                </button>
                <button
                  type="button"
                  onClick={() => setActiveHook("business")}
                  className={`rounded-lg px-3.5 py-2 transition-all ${
                    activeHook === "business"
                      ? "bg-gradient-to-r from-emerald-500 to-cyan-500 font-bold text-slate-950"
                      : isDark
                      ? "text-slate-300 hover:bg-slate-800"
                      : "text-slate-700 hover:bg-white"
                  }`}
                >
                  Company Profit
                </button>
                <button
                  type="button"
                  onClick={() => setActiveHook("zakat")}
                  className={`rounded-lg px-3.5 py-2 transition-all ${
                    activeHook === "zakat"
                      ? "bg-gradient-to-r from-emerald-500 to-cyan-500 font-bold text-slate-950"
                      : isDark
                      ? "text-slate-300 hover:bg-slate-800"
                      : "text-slate-700 hover:bg-white"
                  }`}
                >
                  2.5% Zakat
                </button>
              </div>
            </div>

            <div className="mt-7 grid gap-6 md:grid-cols-2">
              <div
                className={`space-y-4 rounded-2xl border p-5 ${
                  isDark
                    ? "border-slate-800 bg-slate-950/70"
                    : "border-slate-200 bg-slate-50/80"
                }`}
              >
                <div>
                  <label
                    htmlFor="hook-amount"
                    className={`block text-sm font-medium ${
                      isDark ? "text-slate-200" : "text-slate-800"
                    }`}
                  >
                    {activeHook === "business"
                      ? `Monthly Sales (${currency === "USD" ? "$" : "Rs"})`
                      : `Monthly Amount (${currency === "USD" ? "$" : "Rs"})`}
                  </label>
                  <input
                    id="hook-amount"
                    type="number"
                    min={0}
                    step="50"
                    value={monthlyAmount}
                    onChange={(e) => setMonthlyAmount(Number(e.target.value))}
                    className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm font-medium outline-none transition-colors focus:border-emerald-500 ${
                      isDark
                        ? "border-slate-700 bg-slate-900 text-white"
                        : "border-slate-300 bg-white text-slate-900"
                    }`}
                  />
                </div>

                {activeHook === "wealth" && (
                  <>
                    <div>
                      <label
                        htmlFor="hook-rate"
                        className={`block text-sm font-medium ${
                          isDark ? "text-slate-200" : "text-slate-800"
                        }`}
                      >
                        Expected Annual Return (%)
                      </label>
                      <input
                        id="hook-rate"
                        type="number"
                        min={0}
                        max={100}
                        step="0.5"
                        value={rateOrReturn}
                        onChange={(e) => setRateOrReturn(Number(e.target.value))}
                        className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm font-medium outline-none transition-colors focus:border-emerald-500 ${
                          isDark
                            ? "border-slate-700 bg-slate-900 text-white"
                            : "border-slate-300 bg-white text-slate-900"
                        }`}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="hook-years"
                        className={`block text-sm font-medium ${
                          isDark ? "text-slate-200" : "text-slate-800"
                        }`}
                      >
                        Time Horizon (Years)
                      </label>
                      <input
                        id="hook-years"
                        type="number"
                        min={1}
                        max={50}
                        step="1"
                        value={horizonYears}
                        onChange={(e) => setHorizonYears(Number(e.target.value))}
                        className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm font-medium outline-none transition-colors focus:border-emerald-500 ${
                          isDark
                            ? "border-slate-700 bg-slate-900 text-white"
                            : "border-slate-300 bg-white text-slate-900"
                        }`}
                      />
                    </div>
                  </>
                )}
              </div>

              <div
                className={`flex flex-col justify-between space-y-4 rounded-2xl border p-5 ${
                  isDark
                    ? "border-emerald-500/25 bg-gradient-to-br from-emerald-950/60 via-slate-900 to-cyan-950/50"
                    : "border-emerald-600/20 bg-gradient-to-br from-emerald-50 via-white to-cyan-50"
                }`}
              >
                <div>
                  <p
                    className={`text-xs font-bold uppercase tracking-wider ${
                      isDark ? "text-emerald-300" : "text-emerald-800"
                    }`}
                  >
                    {hookPreview.highlightLabel}
                  </p>
                  <p
                    key={hookPreview.highlightValue}
                    className={`animate-hero-reveal mt-1.5 text-3xl font-extrabold sm:text-4xl ${
                      isDark ? "text-white" : "text-slate-950"
                    }`}
                  >
                    {hookPreview.highlightValue}
                  </p>
                </div>

                <div
                  className={`rounded-xl border p-4 ${
                    isDark
                      ? "border-slate-800 bg-slate-950/80"
                      : "border-slate-200 bg-white"
                  }`}
                >
                  <div
                    className={`flex justify-between text-xs font-semibold ${
                      isDark ? "text-slate-300" : "text-slate-700"
                    }`}
                  >
                    <span>{hookPreview.leftLabel}</span>
                    <span>{hookPreview.rightLabel}</span>
                  </div>
                  <div
                    className={`mt-2 flex h-3 w-full overflow-hidden rounded-full ${
                      isDark ? "bg-slate-800" : "bg-slate-100"
                    }`}
                  >
                    <div
                      className="bg-amber-400 transition-all duration-500"
                      style={{ width: `${hookPreview.leftPct}%` }}
                    />
                    <div
                      className="bg-gradient-to-r from-emerald-500 to-cyan-400 transition-all duration-500"
                      style={{ width: `${100 - hookPreview.leftPct}%` }}
                    />
                  </div>
                </div>

                <Link
                  href={`/calculators/${hookPreview.targetSlug}?currency=${currency}&theme=${theme}`}
                  className="animate-shimmer inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-500 px-5 py-3 text-sm font-extrabold text-slate-950 shadow-md transition-transform hover:scale-[1.01]"
                >
                  {hookPreview.ctaText}
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer
        className={`relative z-10 border-t py-8 text-sm transition-colors duration-300 ${
          isDark
            ? "border-slate-800 bg-slate-950 text-slate-400"
            : "border-slate-200 bg-white text-slate-600"
        }`}
      >
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-4 sm:flex-row sm:items-center">
          <p>© 2026 FinCalcPro. All rights reserved.</p>
          <div className="flex flex-wrap gap-5">
            <Link href="/about-us" className="hover:text-emerald-500">
              About Us
            </Link>
            <Link href="/privacy-policy" className="hover:text-emerald-500">
              Privacy Policy
            </Link>
            <Link href="/disclaimer" className="hover:text-emerald-500">
              Disclaimer
            </Link>
            <Link href="/contact-us" className="hover:text-emerald-500">
              Contact Us
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
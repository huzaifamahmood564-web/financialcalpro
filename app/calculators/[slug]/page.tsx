"use client";

import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { Suspense, useCallback, useMemo, useState } from "react";

type CurrencyCode = "USD" | "PKR";
type ThemeMode = "light" | "dark";

interface FAQItem {
  q: string;
  a: string;
}

interface CalculatorInfo {
  title: string;
  category: string;
  description: string;
  useCase: string;
  formulaNote: string;
  howToUse: string[];
  faqs: FAQItem[];
  related: { slug: string; name: string }[];
}

interface PresetOption {
  label: string;
  values: {
    a: number;
    b: number;
    r: number;
    t: number;
    fee?: number;
    inv?: number;
    rev?: number;
    cogs?: number;
    opex?: number;
  };
}

const CALCULATORS: Record<string, CalculatorInfo> = {
  "zakat-calculator": {
    title: "Zakat Calculator (With Nisab Threshold)",
    category: "Personal Finance Calculators",
    description:
      "Calculate your exact 2.5% annual Zakat on cash, bank balances, gold, silver, investments, and business inventory after subtracting short-term liabilities and checking Nisab eligibility.",
    useCase:
      "Use this tool once every lunar year (Hawl) to verify whether your net zakatable wealth meets the Nisab threshold and compute the exact 2.5% Zakat due.",
    formulaNote:
      "Net Zakatable Wealth = (Cash & Bank Savings + Gold & Silver Value + Investments & Business Inventory) − Short-Term Liabilities. If Net Wealth ≥ Nisab Threshold, Zakat Due = Net Wealth × 2.5% (0.025). Otherwise, Zakat Due = 0.",
    howToUse: [
      "Select your preferred currency (USD $ or PKR Rs) at the top right.",
      "Enter all cash in hand, bank balances, gold/silver market value, shares, and tradable business stock.",
      "Enter immediate due debts or liabilities, and verify the Nisab threshold.",
      "Review your Zakat eligibility status and copy the breakdown for your records.",
    ],
    faqs: [
      {
        q: "What is the Nisab threshold for Zakat?",
        a: "Nisab is the minimum net wealth held for one lunar year before Zakat becomes obligatory, equal to 612.36g (52.5 tolas) of silver or 87.48g (7.5 tolas) of gold.",
      },
      {
        q: "Are personal home and car included in Zakat?",
        a: "Personal residences, everyday vehicles, and household items are exempt unless held specifically for trade or resale.",
      },
    ],
    related: [
      { slug: "company-profit-loss-calculator", name: "Company Profit & Loss Calculator" },
      { slug: "freelancer-tax-calculator", name: "Freelancer Tax Calculator" },
      { slug: "sip-calculator", name: "SIP Calculator" },
    ],
  },
  "freelancer-tax-calculator": {
    title: "Freelancer Tax Calculator",
    category: "Tax Calculators",
    description:
      "Estimate net taxable freelance income, effective tax liability, and take-home pay after deducting legitimate business expenses.",
    useCase:
      "Use this to set aside the right percentage from every client invoice so tax season never catches you off guard.",
    formulaNote:
      "Taxable Income = Gross Freelance Revenue − Deductible Business Expenses. Estimated Tax = Taxable Income × Effective Tax Rate (%).",
    howToUse: [
      "Enter your total gross freelance earnings for the month or year.",
      "Enter deductible expenses such as software, internet, hardware, and workspace fees.",
      "Set your applicable tax rate percentage to view net take-home pay.",
    ],
    faqs: [
      {
        q: "What expenses can freelancers deduct?",
        a: "Work laptops, software licenses, cloud hosting, domain fees, internet bills, and business travel.",
      },
    ],
    related: [
      { slug: "company-profit-loss-calculator", name: "Company Profit & Loss Calculator" },
      { slug: "zakat-calculator", name: "Zakat Calculator" },
      { slug: "sip-calculator", name: "SIP Calculator" },
    ],
  },
  "compound-interest-calculator": {
    title: "Compound Interest Calculator",
    category: "Investment Calculators",
    description:
      "Project long-term wealth growth combining an initial lump-sum deposit, recurring monthly contributions, and monthly compounding.",
    useCase:
      "Use this to compare how starting early and reinvesting returns multiplies savings over 5, 10, or 20+ years.",
    formulaNote:
      "Future Value = P(1 + r/n)^(nt) + PMT × [((1 + r/n)^(nt) − 1) / (r/n)].",
    howToUse: [
      "Enter your initial starting deposit.",
      "Enter your planned monthly addition and expected annual return rate.",
      "Adjust the investment duration in years to inspect total contributions versus compound growth.",
    ],
    faqs: [
      {
        q: "Why does compounding accelerate over time?",
        a: "Returns earned each period are reinvested and start generating returns of their own.",
      },
    ],
    related: [
      { slug: "sip-calculator", name: "SIP Calculator" },
      { slug: "zakat-calculator", name: "Zakat Calculator" },
      { slug: "mortgage-calculator", name: "Mortgage Calculator" },
    ],
  },
  "sip-calculator": {
    title: "SIP Calculator",
    category: "Investment Calculators",
    description:
      "Calculate estimated maturity value, total invested capital, and wealth gain for Systematic Investment Plans (SIP).",
    useCase:
      "Use this to plan disciplined monthly investments in mutual funds, index funds, or equity portfolios.",
    formulaNote:
      "Maturity Value = M × [((1 + i)^n − 1) / i] × (1 + i).",
    howToUse: [
      "Choose a quick preset or enter your monthly SIP investment amount.",
      "Enter the expected annual return rate (%) and time horizon in years.",
      "Compare your invested capital against estimated wealth gain.",
    ],
    faqs: [
      {
        q: "What is a Systematic Investment Plan (SIP)?",
        a: "A SIP invests a fixed amount every month to build wealth steadily over time.",
      },
    ],
    related: [
      { slug: "compound-interest-calculator", name: "Compound Interest Calculator" },
      { slug: "freelancer-tax-calculator", name: "Freelancer Tax Calculator" },
      { slug: "zakat-calculator", name: "Zakat Calculator" },
    ],
  },
  "mortgage-calculator": {
    title: "Mortgage Calculator",
    category: "Loan and Mortgage Calculators",
    description:
      "Estimate monthly home or property loan installments, principal-to-interest ratio, and total repayment over the loan tenure.",
    useCase:
      "Use this before finalizing a property purchase to verify whether the monthly installment fits your budget.",
    formulaNote:
      "Monthly EMI = [P × r × (1 + r)^n] / [(1 + r)^n − 1].",
    howToUse: [
      "Enter the total property price and your upfront down payment.",
      "Enter the annual mortgage rate (%) and loan duration in years.",
      "Check the total interest cost compared to the principal borrowed.",
    ],
    faqs: [
      {
        q: "How does a larger down payment reduce mortgage cost?",
        a: "It lowers the loan principal, reducing both monthly installments and total interest paid.",
      },
    ],
    related: [
      { slug: "loan-repayment-calculator", name: "Loan Repayment Calculator" },
      { slug: "compound-interest-calculator", name: "Compound Interest Calculator" },
      { slug: "company-profit-loss-calculator", name: "Company Profit & Loss Calculator" },
    ],
  },
  "crypto-profit-calculator": {
    title: "Crypto Profit Calculator",
    category: "Cryptocurrency Calculators",
    description:
      "Calculate net profit or loss, Return on Investment (ROI %), and exchange trading fees on cryptocurrency trades.",
    useCase:
      "Use this before entering or exiting a trade to know your exact net profit after exchange fees.",
    formulaNote:
      "Net Profit/Loss = (Sell Price × Quantity) − (Buy Price × Quantity) − Total Trading Fees.",
    howToUse: [
      "Enter your buy price per coin and sell price per coin.",
      "Enter the coin quantity and exchange trading fee percentage.",
      "View net profit/loss and ROI percentage instantly.",
    ],
    faqs: [
      {
        q: "How is ROI calculated?",
        a: "ROI (%) = (Net Profit / Initial Buy Cost) × 100.",
      },
    ],
    related: [
      { slug: "crypto-gas-fee-calculator", name: "Crypto Gas Fee Calculator" },
      { slug: "zakat-calculator", name: "Zakat Calculator" },
      { slug: "sip-calculator", name: "SIP Calculator" },
    ],
  },
  "loan-repayment-calculator": {
    title: "Loan Repayment Calculator",
    category: "Loan and Mortgage Calculators",
    description:
      "Calculate fixed monthly installments, total interest cost, and total payoff amount for personal, auto, or business loans.",
    useCase:
      "Use this to compare loan offers from different banks or lenders before borrowing.",
    formulaNote:
      "Monthly Payment = [Net Loan Principal × r × (1 + r)^n] / [(1 + r)^n − 1].",
    howToUse: [
      "Enter the total loan amount and any upfront deposit.",
      "Enter the annual interest rate (%) and repayment duration in years.",
      "Inspect the monthly payment and total interest payable.",
    ],
    faqs: [
      {
        q: "Why compare total interest alongside monthly EMI?",
        a: "Longer loan terms lower monthly EMI but increase total interest over the full tenure.",
      },
    ],
    related: [
      { slug: "mortgage-calculator", name: "Mortgage Calculator" },
      { slug: "company-profit-loss-calculator", name: "Company Profit & Loss Calculator" },
      { slug: "freelancer-tax-calculator", name: "Freelancer Tax Calculator" },
    ],
  },
  "crypto-gas-fee-calculator": {
    title: "Crypto Gas Fee Calculator",
    category: "Cryptocurrency Calculators",
    description:
      "Estimate EVM blockchain transaction fees in native tokens and converted fiat currency (USD or PKR).",
    useCase:
      "Use this to check network transaction costs before sending on-chain transfers.",
    formulaNote:
      "Fee in Native Token = (Gas Limit × Gas Price in Gwei) / 1,000,000,000.",
    howToUse: [
      "Enter the Gas Limit and current Gwei gas price.",
      "Enter the native token price in USD or PKR.",
      "Check the exact fee in native tokens and fiat currency.",
    ],
    faqs: [
      {
        q: "What is Gwei?",
        a: "Gwei is one-billionth of an ETH (0.000000001 ETH), used to price EVM network gas.",
      },
    ],
    related: [
      { slug: "crypto-profit-calculator", name: "Crypto Profit Calculator" },
      { slug: "freelancer-tax-calculator", name: "Freelancer Tax Calculator" },
      { slug: "sip-calculator", name: "SIP Calculator" },
    ],
  },
  "company-profit-loss-calculator": {
    title: "Company Profit & Loss Calculator",
    category: "Personal Finance Calculators",
    description:
      "Analyze initial investment, monthly and annual revenue, direct costs (COGS), operating expenses, corporate tax, net profit/loss, profit margin, and investment ROI.",
    useCase:
      "Use this for business planning, capital payback tracking, and monthly/annual profit & loss reviews.",
    formulaNote:
      "Gross Profit = Revenue − COGS. Pre-Tax Profit = Gross Profit − Operating Expenses. Net Profit = Pre-Tax Profit − Tax. Annual ROI = (Annual Net Profit / Initial Investment) × 100.",
    howToUse: [
      "Enter your Initial Capital Investment along with Sales Revenue, Direct Costs (COGS), Operating Expenses, and Tax Rate.",
      "Switch between Monthly Input or Annual Input.",
      "Inspect the full Monthly vs. Annual P&L and Investment ROI table.",
    ],
    faqs: [
      {
        q: "How is Investment ROI calculated here?",
        a: "Annual ROI (%) compares your net annual profit against your initial capital investment.",
      },
      {
        q: "What if Net Profit is negative?",
        a: "The summary and table clearly display the net loss and negative margin so you can adjust pricing or costs.",
      },
    ],
    related: [
      { slug: "freelancer-tax-calculator", name: "Freelancer Tax Calculator" },
      { slug: "zakat-calculator", name: "Zakat Calculator" },
      { slug: "loan-repayment-calculator", name: "Loan Repayment Calculator" },
    ],
  },
};

const PRESETS: Record<string, PresetOption[]> = {
  "zakat-calculator": [
    { label: "Below Nisab Example", values: { a: 800, b: 200, r: 100, t: 300 } },
    { label: "Standard Savings", values: { a: 12000, b: 3000, r: 2500, t: 1000 } },
    { label: "Business + Gold", values: { a: 45000, b: 18000, r: 25000, t: 4000 } },
  ],
  "sip-calculator": [
    { label: "5,000 / mo", values: { a: 0, b: 5000, r: 12, t: 10 } },
    { label: "15,000 / mo", values: { a: 0, b: 15000, r: 12, t: 15 } },
    { label: "50,000 / mo", values: { a: 0, b: 50000, r: 14, t: 20 } },
  ],
  "company-profit-loss-calculator": [
    {
      label: "Small Shop",
      values: { a: 0, b: 0, r: 0, t: 0, inv: 20000, rev: 15000, cogs: 7000, opex: 3500 },
    },
    {
      label: "Agency",
      values: { a: 0, b: 0, r: 0, t: 0, inv: 15000, rev: 40000, cogs: 8000, opex: 16000 },
    },
    {
      label: "E-Commerce",
      values: { a: 0, b: 0, r: 0, t: 0, inv: 50000, rev: 85000, cogs: 42000, opex: 22000 },
    },
  ],
};

function CalculatorDetailContent() {
  const params = useParams<{ slug: string }>();
  const searchParams = useSearchParams();
  const slug = params?.slug ?? "";
  const info = CALCULATORS[slug];

  const qCurrency = searchParams?.get("currency");
  const initialCurrency: CurrencyCode =
    qCurrency === "PKR" || qCurrency === "USD" ? qCurrency : "USD";

  const qTheme = searchParams?.get("theme");
  const initialTheme: ThemeMode =
    qTheme === "dark" || qTheme === "light" ? qTheme : "light";

  const [currencyOverride, setCurrencyOverride] = useState<CurrencyCode | null>(
    null
  );
  const currency: CurrencyCode = currencyOverride ?? initialCurrency;
  const unitLabel = currency === "USD" ? "USD ($)" : "PKR (Rs)";

  const [themeOverride, setThemeOverride] = useState<ThemeMode | null>(() => {
    if (typeof window === "undefined" || qTheme) return null;
    const savedTheme = window.localStorage.getItem("fincalc_theme");
    return savedTheme === "dark" || savedTheme === "light" ? savedTheme : null;
  });
  const theme: ThemeMode = themeOverride ?? initialTheme;
  const isDark = theme === "dark";

  const handleThemeChange = (nextTheme: ThemeMode) => {
    setThemeOverride(nextTheme);
    if (typeof window !== "undefined") {
      window.localStorage.setItem("fincalc_theme", nextTheme);
    }
  };

  const [copied, setCopied] = useState(false);

  const money = useCallback(
    (val: number) => {
      const safe = Number.isFinite(val) ? val : 0;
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

  // Company Profit & Loss inputs (including Initial Investment)
  const [period, setPeriod] = useState<"monthly" | "annual">("monthly");
  const [initialInvestment, setInitialInvestment] = useState(30000);
  const [salesRevenue, setSalesRevenue] = useState(25000);
  const [directCosts, setDirectCosts] = useState(8000);
  const [operatingExpenses, setOperatingExpenses] = useState(7000);
  const [taxRate, setTaxRate] = useState(15);

  // Shared inputs for Zakat & other calculators
  const [amountA, setAmountA] = useState(20000);
  const [amountB, setAmountB] = useState(5000);
  const [rateOrPrice, setRateOrPrice] = useState(10);
  const [yearsOrUnits, setYearsOrUnits] = useState(10);
  const [extraPct, setExtraPct] = useState(1.5);

  const [nisabThreshold, setNisabThreshold] = useState<number>(
    initialCurrency === "PKR" ? 185000 : 650
  );

  const handleCurrencyChange = (nextCurrency: CurrencyCode) => {
    setCurrencyOverride(nextCurrency);
    if (slug === "zakat-calculator") {
      setNisabThreshold(nextCurrency === "PKR" ? 185000 : 650);
    }
  };

  const applyPreset = (preset: PresetOption) => {
    setAmountA(preset.values.a);
    setAmountB(preset.values.b);
    setRateOrPrice(preset.values.r);
    setYearsOrUnits(preset.values.t);
    if (typeof preset.values.fee === "number") setExtraPct(preset.values.fee);
    if (typeof preset.values.inv === "number")
      setInitialInvestment(preset.values.inv);
    if (typeof preset.values.rev === "number") setSalesRevenue(preset.values.rev);
    if (typeof preset.values.cogs === "number") setDirectCosts(preset.values.cogs);
    if (typeof preset.values.opex === "number")
      setOperatingExpenses(preset.values.opex);
  };

  const companySummary = useMemo(() => {
    const investment = Math.max(0, initialInvestment);
    const revInput = Math.max(0, salesRevenue);
    const cogsInput = Math.max(0, directCosts);
    const opexInput = Math.max(0, operatingExpenses);
    const taxPct = Math.max(0, Math.min(100, taxRate));

    const multiplierToAnnual = period === "monthly" ? 12 : 1;

    const annualRevenue = revInput * multiplierToAnnual;
    const annualCogs = cogsInput * multiplierToAnnual;
    const annualOpex = opexInput * multiplierToAnnual;
    const annualTotalCosts = annualCogs + annualOpex;
    const annualGrossProfit = annualRevenue - annualCogs;
    const annualPreTax = annualRevenue - annualTotalCosts;
    const annualTax = annualPreTax > 0 ? annualPreTax * (taxPct / 100) : 0;
    const annualNet = annualPreTax - annualTax;

    const monthlyRevenue = annualRevenue / 12;
    const monthlyCogs = annualCogs / 12;
    const monthlyOpex = annualOpex / 12;
    const monthlyTotalCosts = annualTotalCosts / 12;
    const monthlyGrossProfit = annualGrossProfit / 12;
    const monthlyTax = annualTax / 12;
    const monthlyNet = annualNet / 12;

    const netMarginPct =
      annualRevenue > 0 ? (annualNet / annualRevenue) * 100 : 0;
    const annualRoiPct = investment > 0 ? (annualNet / investment) * 100 : 0;
    const paybackMonths =
      investment > 0 && monthlyNet > 0 ? investment / monthlyNet : null;

    const costRatio =
      annualRevenue > 0
        ? Math.min(100, Math.max(0, (annualTotalCosts / annualRevenue) * 100))
        : 0;

    return {
      investment,
      monthlyRevenue,
      annualRevenue,
      monthlyCogs,
      annualCogs,
      monthlyOpex,
      annualOpex,
      monthlyTotalCosts,
      annualTotalCosts,
      monthlyGrossProfit,
      annualGrossProfit,
      monthlyTax,
      annualTax,
      monthlyNet,
      annualNet,
      netMarginPct,
      annualRoiPct,
      paybackMonths,
      costRatio,
    };
  }, [
    period,
    initialInvestment,
    salesRevenue,
    directCosts,
    operatingExpenses,
    taxRate,
  ]);

  const result = useMemo(() => {
    const a = Math.max(0, amountA);
    const b = Math.max(0, amountB);
    const r = Math.max(0, rateOrPrice);
    const t = Math.max(0, yearsOrUnits);
    const feePct = Math.max(0, extraPct);

    if (slug === "zakat-calculator") {
      const totalAssets = a + b + r;
      const netZakatableAssets = Math.max(0, totalAssets - t);
      const safeNisab = Math.max(0, nisabThreshold);
      const isEligible =
        netZakatableAssets >= safeNisab && netZakatableAssets > 0;
      const zakatDue = isEligible ? netZakatableAssets * 0.025 : 0;
      const zakatSharePct = isEligible ? 2.5 : 0;

      return {
        primaryLabel: isEligible
          ? "Zakat Payable (2.5% — Above Nisab)"
          : "Zakat Payable (Below Nisab Threshold)",
        primaryValue: money(zakatDue),
        secondaryLabel: "Net Zakatable Wealth (Assets − Debts)",
        secondaryValue: money(netZakatableAssets),
        tertiaryLabel: `Nisab Threshold (${
          isEligible ? "Eligible" : "Not Eligible"
        })`,
        tertiaryValue: money(safeNisab),
        barLeftLabel: isEligible ? "Zakat Due (2.5%)" : "Zakat Due (0%)",
        barRightLabel: "Net Retained Wealth",
        barLeftPct: zakatSharePct,
        copyText: `${info?.title ?? "Zakat Calculator"} (${unitLabel})\nGross Assets: ${money(
          totalAssets
        )}\nLess Liabilities: ${money(t)}\nNet Zakatable Wealth: ${money(
          netZakatableAssets
        )}\nNisab Threshold: ${money(safeNisab)}\nStatus: ${
          isEligible ? "Eligible (Above Nisab)" : "Below Nisab"
        }\nZakat Due (2.5%): ${money(zakatDue)}`,
      };
    }

    if (slug === "freelancer-tax-calculator") {
      const taxableIncome = Math.max(0, a - b);
      const estimatedTax = taxableIncome * (r / 100);
      const netIncome = taxableIncome - estimatedTax;
      const taxPct =
        taxableIncome > 0
          ? Math.min(100, Math.max(0, (estimatedTax / taxableIncome) * 100))
          : 0;
      return {
        primaryLabel: "Estimated Tax",
        primaryValue: money(estimatedTax),
        secondaryLabel: "Net After-Tax Income",
        secondaryValue: money(netIncome),
        tertiaryLabel: "Taxable Income",
        tertiaryValue: money(taxableIncome),
        barLeftLabel: "Tax",
        barRightLabel: "Net Income",
        barLeftPct: taxPct,
        copyText: `${info?.title ?? "Tax Calculator"} (${unitLabel})\nEstimated Tax: ${money(
          estimatedTax
        )}\nNet Income: ${money(netIncome)}\nTaxable Income: ${money(taxableIncome)}`,
      };
    }

    if (slug === "compound-interest-calculator") {
      const months = Math.round(t * 12);
      const monthlyRate = r / 100 / 12;
      const compoundPrincipal = a * Math.pow(1 + monthlyRate, months);
      const sipPart =
        months === 0
          ? 0
          : monthlyRate === 0
          ? b * months
          : b * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate);
      const totalValue = compoundPrincipal + sipPart;
      const totalContributed = a + b * months;
      const interestEarned = Math.max(0, totalValue - totalContributed);
      const investedPct =
        totalValue > 0
          ? Math.min(100, Math.max(0, (totalContributed / totalValue) * 100))
          : 50;
      return {
        primaryLabel: "Projected Final Value",
        primaryValue: money(totalValue),
        secondaryLabel: "Total Contributions",
        secondaryValue: money(totalContributed),
        tertiaryLabel: "Interest / Growth Earned",
        tertiaryValue: money(interestEarned),
        barLeftLabel: "Invested",
        barRightLabel: "Growth",
        barLeftPct: investedPct,
        copyText: `${info?.title ?? "Compound Calculator"} (${unitLabel})\nFinal Value: ${money(
          totalValue
        )}\nTotal Contributions: ${money(totalContributed)}\nGrowth Earned: ${money(
          interestEarned
        )}`,
      };
    }

    if (slug === "sip-calculator") {
      const months = Math.round(t * 12);
      const monthlyRate = r / 100 / 12;
      const totalInvested = b * months;
      const maturity =
        months === 0
          ? 0
          : monthlyRate === 0
          ? totalInvested
          : b *
            ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) *
            (1 + monthlyRate);
      const returns = Math.max(0, maturity - totalInvested);
      const investedPct =
        maturity > 0
          ? Math.min(100, Math.max(0, (totalInvested / maturity) * 100))
          : 50;
      return {
        primaryLabel: "Estimated Maturity Value",
        primaryValue: money(maturity),
        secondaryLabel: "Total Invested",
        secondaryValue: money(totalInvested),
        tertiaryLabel: "Estimated Returns",
        tertiaryValue: money(returns),
        barLeftLabel: "Invested",
        barRightLabel: "Returns",
        barLeftPct: investedPct,
        copyText: `${info?.title ?? "SIP Calculator"} (${unitLabel})\nMaturity Value: ${money(
          maturity
        )}\nTotal Invested: ${money(totalInvested)}\nEstimated Returns: ${money(returns)}`,
      };
    }

    if (slug === "mortgage-calculator" || slug === "loan-repayment-calculator") {
      const principal = Math.max(0, a - b);
      const months = Math.max(1, Math.round(t * 12));
      const monthlyRate = r / 100 / 12;
      const monthlyPayment =
        monthlyRate === 0
          ? principal / months
          : (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
            (Math.pow(1 + monthlyRate, months) - 1);
      const totalPaid = monthlyPayment * months;
      const totalInterest = Math.max(0, totalPaid - principal);
      const principalPct =
        totalPaid > 0
          ? Math.min(100, Math.max(0, (principal / totalPaid) * 100))
          : 50;
      return {
        primaryLabel: "Estimated Monthly Payment",
        primaryValue: money(monthlyPayment),
        secondaryLabel: "Total Interest Cost",
        secondaryValue: money(totalInterest),
        tertiaryLabel: "Total Repayment",
        tertiaryValue: money(totalPaid),
        barLeftLabel: "Principal",
        barRightLabel: "Interest",
        barLeftPct: principalPct,
        copyText: `${info?.title ?? "Loan Calculator"} (${unitLabel})\nMonthly Payment: ${money(
          monthlyPayment
        )}\nTotal Interest: ${money(totalInterest)}\nTotal Repayment: ${money(totalPaid)}`,
      };
    }

    if (slug === "crypto-profit-calculator") {
      const buyTotal = a * t;
      const sellTotal = b * t;
      const fees = (buyTotal + sellTotal) * (feePct / 100);
      const netProfit = sellTotal - buyTotal - fees;
      const roi = buyTotal > 0 ? (netProfit / buyTotal) * 100 : 0;
      const costPct =
        buyTotal + sellTotal > 0
          ? Math.min(100, Math.max(0, (buyTotal / (buyTotal + sellTotal)) * 100))
          : 50;
      return {
        primaryLabel: "Net Profit / Loss",
        primaryValue: money(netProfit),
        secondaryLabel: "Return on Investment (ROI)",
        secondaryValue: `${roi.toFixed(2)}%`,
        tertiaryLabel: "Estimated Trading Fees",
        tertiaryValue: money(fees),
        barLeftLabel: "Buy Value",
        barRightLabel: "Sell Value",
        barLeftPct: costPct,
        copyText: `${info?.title ?? "Crypto Profit"} (${unitLabel})\nNet Profit/Loss: ${money(
          netProfit
        )}\nROI: ${roi.toFixed(2)}%\nTrading Fees: ${money(fees)}`,
      };
    }

    const gasUnits = Math.max(1, a);
    const gweiPrice = r;
    const tokenPriceInSelectedUnit = b;
    const feeInNativeToken = (gasUnits * gweiPrice) / 1_000_000_000;
    const feeInSelectedUnit = feeInNativeToken * tokenPriceInSelectedUnit;
    return {
      primaryLabel: `Estimated Gas Fee (${currency})`,
      primaryValue: money(feeInSelectedUnit),
      secondaryLabel: "Fee in Native Token",
      secondaryValue: `${feeInNativeToken.toFixed(6)} tokens`,
      tertiaryLabel: "Gas Limit × Gwei",
      tertiaryValue: `${gasUnits.toLocaleString()} × ${gweiPrice}`,
      barLeftLabel: "Network Fee Share",
      barRightLabel: "Token Value",
      barLeftPct: 35,
      copyText: `${info?.title ?? "Gas Fee Calculator"} (${unitLabel})\nEstimated Fee: ${money(
        feeInSelectedUnit
      )}\nNative Token: ${feeInNativeToken.toFixed(6)}`,
    };
  }, [
    slug,
    amountA,
    amountB,
    rateOrPrice,
    yearsOrUnits,
    extraPct,
    nisabThreshold,
    money,
    currency,
    info?.title,
    unitLabel,
  ]);

  const handleCopy = async (textToCopy: string) => {
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  if (!info) {
    return (
      <main
        className={`mx-auto w-full max-w-3xl flex-1 px-4 py-14 ${
          isDark ? "bg-slate-950 text-slate-100" : "bg-white text-slate-900"
        }`}
      >
        <h1 className="text-2xl font-bold">Calculator Not Found</h1>
        <p className="mt-2 text-sm opacity-80">
          The requested calculator slug could not be found.
        </p>
        <Link
          href="/"
          className="mt-5 inline-block rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
        >
          Back to Home
        </Link>
      </main>
    );
  }

  const activePresets = PRESETS[slug] ?? [
    { label: "Standard", values: { a: 25000, b: 5000, r: 12, t: 10 } },
    { label: "Growth", values: { a: 60000, b: 12000, r: 15, t: 15 } },
    { label: "Large", values: { a: 120000, b: 25000, r: 18, t: 20 } },
  ];

  const companyCopyText = `${info.title} (${unitLabel})\nInitial Investment: ${money(
    companySummary.investment
  )}\nMonthly Revenue: ${money(companySummary.monthlyRevenue)} | Annual Revenue: ${money(
    companySummary.annualRevenue
  )}\nMonthly Total Costs: ${money(companySummary.monthlyTotalCosts)} | Annual Total Costs: ${money(
    companySummary.annualTotalCosts
  )}\nMonthly Net: ${money(companySummary.monthlyNet)} | Annual Net: ${money(
    companySummary.annualNet
  )} (${companySummary.netMarginPct.toFixed(2)}% margin | ${companySummary.annualRoiPct.toFixed(
    2
  )}% annual ROI)`;

  return (
    <main
      className={`min-h-screen w-full flex-1 px-4 py-10 transition-colors ${
        isDark ? "bg-slate-950 text-slate-100" : "bg-white text-slate-900"
      }`}
    >
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href={`/?currency=${currency}&theme=${theme}`}
            className="text-sm font-semibold text-emerald-500 hover:underline"
          >
            ← Back to Home
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <div
              className={`inline-flex rounded-lg border p-0.5 text-xs font-semibold ${
                isDark
                  ? "border-slate-700 bg-slate-900"
                  : "border-slate-300 bg-slate-50"
              }`}
            >
              <button
                type="button"
                onClick={() => handleThemeChange("light")}
                className={`rounded-md px-3 py-1.5 ${
                  !isDark
                    ? "bg-slate-900 text-white"
                    : "text-slate-300 hover:bg-slate-800"
                }`}
              >
                Light
              </button>
              <button
                type="button"
                onClick={() => handleThemeChange("dark")}
                className={`rounded-md px-3 py-1.5 ${
                  isDark
                    ? "bg-emerald-600 text-white"
                    : "text-slate-700 hover:bg-white"
                }`}
              >
                Dark
              </button>
            </div>

            <div
              className={`inline-flex rounded-lg border p-0.5 text-xs font-semibold ${
                isDark
                  ? "border-slate-700 bg-slate-900"
                  : "border-slate-300 bg-slate-50"
              }`}
            >
              <button
                type="button"
                onClick={() => handleCurrencyChange("USD")}
                className={`rounded-md px-3 py-1.5 ${
                  currency === "USD"
                    ? "bg-emerald-600 text-white"
                    : isDark
                    ? "text-slate-300 hover:bg-slate-800"
                    : "text-slate-700 hover:bg-white"
                }`}
              >
                Dollars ($)
              </button>
              <button
                type="button"
                onClick={() => handleCurrencyChange("PKR")}
                className={`rounded-md px-3 py-1.5 ${
                  currency === "PKR"
                    ? "bg-emerald-600 text-white"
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

        <div className="mt-5">
          <span
            className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${
              isDark
                ? "bg-emerald-950 text-emerald-300"
                : "bg-emerald-50 text-emerald-800"
            }`}
          >
            {info.category}
          </span>
          <h1
            className={`mt-2 text-3xl font-bold ${
              isDark ? "text-white" : "text-slate-950"
            }`}
          >
            {info.title}
          </h1>
          <p
            className={`mt-2 max-w-3xl text-sm ${
              isDark ? "text-slate-300" : "text-slate-600"
            }`}
          >
            {info.description}
          </p>
          <p
            className={`mt-3 max-w-3xl rounded-xl border px-4 py-2.5 text-xs ${
              isDark
                ? "border-slate-800 bg-slate-900 text-slate-300"
                : "border-slate-200 bg-slate-50 text-slate-700"
            }`}
          >
            <strong className={isDark ? "text-white" : "text-slate-900"}>
              Practical Use Case:
            </strong>{" "}
            {info.useCase}
          </p>
        </div>

        {slug === "company-profit-loss-calculator" ? (
          <div className="mt-8 space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <div
                className={`space-y-4 rounded-2xl border p-6 shadow-sm ${
                  isDark
                    ? "border-slate-800 bg-slate-900"
                    : "border-slate-200 bg-white"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2
                    className={`text-lg font-bold ${
                      isDark ? "text-white" : "text-slate-950"
                    }`}
                  >
                    Investment &amp; Financials ({unitLabel})
                  </h2>
                  <div
                    className={`inline-flex rounded-lg border p-0.5 text-xs font-semibold ${
                      isDark
                        ? "border-slate-700 bg-slate-950"
                        : "border-slate-200 bg-slate-50"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setPeriod("monthly")}
                      className={`rounded-md px-3 py-1.5 ${
                        period === "monthly"
                          ? "bg-emerald-600 text-white"
                          : isDark
                          ? "text-slate-300"
                          : "text-slate-700"
                      }`}
                    >
                      Monthly Input
                    </button>
                    <button
                      type="button"
                      onClick={() => setPeriod("annual")}
                      className={`rounded-md px-3 py-1.5 ${
                        period === "annual"
                          ? "bg-emerald-600 text-white"
                          : isDark
                          ? "text-slate-300"
                          : "text-slate-700"
                      }`}
                    >
                      Annual Input
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {activePresets.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => applyPreset(preset)}
                      className={`rounded-full border px-3 py-1 text-xs font-medium ${
                        isDark
                          ? "border-slate-700 bg-slate-950 text-slate-200 hover:border-emerald-500"
                          : "border-slate-300 bg-slate-50 text-slate-700 hover:border-emerald-500 hover:text-emerald-700"
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>

                <label
                  className={`block text-sm font-medium ${
                    isDark ? "text-slate-200" : "text-slate-800"
                  }`}
                >
                  Initial / Total Capital Investment ({unitLabel})
                  <input
                    type="number"
                    min={0}
                    value={initialInvestment}
                    onChange={(e) => setInitialInvestment(Number(e.target.value))}
                    className={`mt-1.5 w-full rounded-lg border px-3.5 py-2 text-sm ${
                      isDark
                        ? "border-slate-700 bg-slate-950 text-white"
                        : "border-slate-300 bg-white text-slate-900"
                    }`}
                  />
                </label>

                <label
                  className={`block text-sm font-medium ${
                    isDark ? "text-slate-200" : "text-slate-800"
                  }`}
                >
                  Sales / Revenue ({period === "monthly" ? "Monthly" : "Annual"}{" "}
                  in {unitLabel})
                  <input
                    type="number"
                    min={0}
                    value={salesRevenue}
                    onChange={(e) => setSalesRevenue(Number(e.target.value))}
                    className={`mt-1.5 w-full rounded-lg border px-3.5 py-2 text-sm ${
                      isDark
                        ? "border-slate-700 bg-slate-950 text-white"
                        : "border-slate-300 bg-white text-slate-900"
                    }`}
                  />
                </label>

                <label
                  className={`block text-sm font-medium ${
                    isDark ? "text-slate-200" : "text-slate-800"
                  }`}
                >
                  Direct Costs / COGS (
                  {period === "monthly" ? "Monthly" : "Annual"} in {unitLabel})
                  <input
                    type="number"
                    min={0}
                    value={directCosts}
                    onChange={(e) => setDirectCosts(Number(e.target.value))}
                    className={`mt-1.5 w-full rounded-lg border px-3.5 py-2 text-sm ${
                      isDark
                        ? "border-slate-700 bg-slate-950 text-white"
                        : "border-slate-300 bg-white text-slate-900"
                    }`}
                  />
                </label>

                <label
                  className={`block text-sm font-medium ${
                    isDark ? "text-slate-200" : "text-slate-800"
                  }`}
                >
                  Operating Expenses (
                  {period === "monthly" ? "Monthly" : "Annual"} in {unitLabel})
                  <input
                    type="number"
                    min={0}
                    value={operatingExpenses}
                    onChange={(e) => setOperatingExpenses(Number(e.target.value))}
                    className={`mt-1.5 w-full rounded-lg border px-3.5 py-2 text-sm ${
                      isDark
                        ? "border-slate-700 bg-slate-950 text-white"
                        : "border-slate-300 bg-white text-slate-900"
                    }`}
                  />
                </label>

                <label
                  className={`block text-sm font-medium ${
                    isDark ? "text-slate-200" : "text-slate-800"
                  }`}
                >
                  Estimated Corporate Tax Rate (%)
                  <input
                    type="number"
                    min={0}
                    max={100}
                    step="0.5"
                    value={taxRate}
                    onChange={(e) => setTaxRate(Number(e.target.value))}
                    className={`mt-1.5 w-full rounded-lg border px-3.5 py-2 text-sm ${
                      isDark
                        ? "border-slate-700 bg-slate-950 text-white"
                        : "border-slate-300 bg-white text-slate-900"
                    }`}
                  />
                </label>
              </div>

              <div
                className={`space-y-4 rounded-2xl border p-6 ${
                  isDark
                    ? "border-slate-800 bg-slate-900/80"
                    : "border-slate-200 bg-slate-50"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h2
                    className={`text-lg font-bold ${
                      isDark ? "text-white" : "text-slate-950"
                    }`}
                  >
                    Key Highlights ({unitLabel})
                  </h2>
                  <button
                    type="button"
                    onClick={() => handleCopy(companyCopyText)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                      isDark
                        ? "border-slate-700 bg-slate-950 text-slate-200 hover:bg-slate-800"
                        : "border-slate-300 bg-white text-slate-800 hover:bg-slate-100"
                    }`}
                  >
                    {copied ? "Copied!" : "Copy Summary"}
                  </button>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div
                    className={`rounded-xl border p-4 ${
                      isDark
                        ? "border-slate-800 bg-slate-950"
                        : "border-slate-200 bg-white"
                    }`}
                  >
                    <p className="text-xs font-medium uppercase opacity-70">
                      Initial Investment
                    </p>
                    <p className="mt-1 text-lg font-bold">
                      {money(companySummary.investment)}
                    </p>
                  </div>

                  <div
                    className={`rounded-xl border p-4 ${
                      isDark
                        ? "border-slate-800 bg-slate-950"
                        : "border-slate-200 bg-white"
                    }`}
                  >
                    <p className="text-xs font-medium uppercase opacity-70">
                      Annual Return on Investment
                    </p>
                    <p className="mt-1 text-lg font-bold">
                      {companySummary.investment > 0
                        ? `${companySummary.annualRoiPct.toFixed(2)}%`
                        : "N/A"}
                    </p>
                  </div>

                  <div
                    className={`rounded-xl border p-4 ${
                      isDark
                        ? "border-slate-800 bg-slate-950"
                        : "border-slate-200 bg-white"
                    }`}
                  >
                    <p className="text-xs font-medium uppercase opacity-70">
                      Net Profit Margin
                    </p>
                    <p className="mt-1 text-lg font-bold">
                      {companySummary.netMarginPct.toFixed(2)}%
                    </p>
                  </div>

                  <div
                    className={`rounded-xl border p-4 ${
                      isDark
                        ? "border-slate-800 bg-slate-950"
                        : "border-slate-200 bg-white"
                    }`}
                  >
                    <p className="text-xs font-medium uppercase opacity-70">
                      Est. Capital Payback
                    </p>
                    <p className="mt-1 text-lg font-bold">
                      {companySummary.paybackMonths !== null
                        ? `${companySummary.paybackMonths.toFixed(1)} months`
                        : "—"}
                    </p>
                  </div>
                </div>

                <div
                  className={`rounded-xl border p-4 ${
                    isDark
                      ? "border-slate-800 bg-slate-950"
                      : "border-slate-200 bg-white"
                  }`}
                >
                  <div className="flex justify-between text-xs font-medium">
                    <span>
                      Total Costs ({companySummary.costRatio.toFixed(0)}%)
                    </span>
                    <span>
                      Remaining ({(100 - companySummary.costRatio).toFixed(0)}%)
                    </span>
                  </div>
                  <div
                    className={`mt-2 flex h-3 w-full overflow-hidden rounded-full ${
                      isDark ? "bg-slate-800" : "bg-slate-100"
                    }`}
                  >
                    <div
                      className="bg-amber-500 transition-all"
                      style={{ width: `${companySummary.costRatio}%` }}
                    />
                    <div
                      className="bg-emerald-600 transition-all"
                      style={{ width: `${100 - companySummary.costRatio}%` }}
                    />
                  </div>
                </div>

                <div
                  className={`rounded-xl border p-4 ${
                    companySummary.annualNet >= 0
                      ? isDark
                        ? "border-emerald-800 bg-emerald-950/60"
                        : "border-emerald-200 bg-emerald-50"
                      : isDark
                      ? "border-rose-800 bg-rose-950/60"
                      : "border-rose-200 bg-rose-50"
                  }`}
                >
                  <p className="text-xs font-semibold uppercase opacity-80">
                    {companySummary.annualNet >= 0
                      ? "Net Profit (Monthly / Annual)"
                      : "Net Loss (Monthly / Annual)"}
                  </p>
                  <p className="mt-1 text-lg font-bold">
                    Monthly: {money(companySummary.monthlyNet)} • Annual:{" "}
                    {money(companySummary.annualNet)}
                  </p>
                </div>
              </div>
            </div>

            {/* Structured Monthly & Annual P&L Table */}
            <div
              className={`overflow-x-auto rounded-2xl border p-6 shadow-sm ${
                isDark
                  ? "border-slate-800 bg-slate-900"
                  : "border-slate-200 bg-white"
              }`}
            >
              <h2
                className={`text-lg font-bold ${
                  isDark ? "text-white" : "text-slate-950"
                }`}
              >
                Monthly &amp; Annual Profit / Loss Table ({unitLabel})
              </h2>
              <table className="mt-4 w-full border-collapse text-left text-sm">
                <thead>
                  <tr
                    className={`border-b text-xs uppercase ${
                      isDark
                        ? "border-slate-800 text-slate-400"
                        : "border-slate-200 text-slate-600"
                    }`}
                  >
                    <th className="py-2.5 pr-4">Line Item</th>
                    <th className="py-2.5 px-4">Monthly</th>
                    <th className="py-2.5 pl-4">Annual</th>
                  </tr>
                </thead>
                <tbody
                  className={`divide-y ${
                    isDark ? "divide-slate-800" : "divide-slate-200"
                  }`}
                >
                  <tr>
                    <td className="py-2.5 pr-4 font-medium">
                      Initial Investment (One-Time)
                    </td>
                    <td className="py-2.5 px-4">—</td>
                    <td className="py-2.5 pl-4 font-semibold">
                      {money(companySummary.investment)}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-medium">Sales / Revenue</td>
                    <td className="py-2.5 px-4">
                      {money(companySummary.monthlyRevenue)}
                    </td>
                    <td className="py-2.5 pl-4">
                      {money(companySummary.annualRevenue)}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-medium">
                      Direct Costs (COGS)
                    </td>
                    <td className="py-2.5 px-4">
                      {money(companySummary.monthlyCogs)}
                    </td>
                    <td className="py-2.5 pl-4">
                      {money(companySummary.annualCogs)}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-medium">Gross Profit</td>
                    <td className="py-2.5 px-4 font-semibold">
                      {money(companySummary.monthlyGrossProfit)}
                    </td>
                    <td className="py-2.5 pl-4 font-semibold">
                      {money(companySummary.annualGrossProfit)}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-medium">
                      Operating Expenses
                    </td>
                    <td className="py-2.5 px-4">
                      {money(companySummary.monthlyOpex)}
                    </td>
                    <td className="py-2.5 pl-4">
                      {money(companySummary.annualOpex)}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-medium">
                      Estimated Tax ({taxRate}%)
                    </td>
                    <td className="py-2.5 px-4">
                      {money(companySummary.monthlyTax)}
                    </td>
                    <td className="py-2.5 pl-4">
                      {money(companySummary.annualTax)}
                    </td>
                  </tr>
                  <tr className="font-bold text-emerald-500">
                    <td className="py-3 pr-4">
                      {companySummary.annualNet >= 0 ? "Net Profit" : "Net Loss"}
                    </td>
                    <td className="py-3 px-4">
                      {money(companySummary.monthlyNet)}
                    </td>
                    <td className="py-3 pl-4">
                      {money(companySummary.annualNet)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div
              className={`space-y-4 rounded-2xl border p-6 shadow-sm ${
                isDark
                  ? "border-slate-800 bg-slate-900"
                  : "border-slate-200 bg-white"
              }`}
            >
              <h2
                className={`text-lg font-bold ${
                  isDark ? "text-white" : "text-slate-950"
                }`}
              >
                Inputs ({unitLabel})
              </h2>

              <div className="flex flex-wrap gap-2">
                {activePresets.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => applyPreset(preset)}
                    className={`rounded-full border px-3 py-1 text-xs font-medium ${
                      isDark
                        ? "border-slate-700 bg-slate-950 text-slate-200 hover:border-emerald-500"
                        : "border-slate-300 bg-slate-50 text-slate-700 hover:border-emerald-500 hover:text-emerald-700"
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              <label
                className={`block text-sm font-medium ${
                  isDark ? "text-slate-200" : "text-slate-800"
                }`}
              >
                {slug === "zakat-calculator"
                  ? `Cash & Bank Savings (${unitLabel})`
                  : `Primary Amount (${unitLabel}) / Gas Limit`}
                <input
                  type="number"
                  min={0}
                  value={amountA}
                  onChange={(e) => setAmountA(Number(e.target.value))}
                  className={`mt-1.5 w-full rounded-lg border px-3.5 py-2 text-sm ${
                    isDark
                      ? "border-slate-700 bg-slate-950 text-white"
                      : "border-slate-300 bg-white text-slate-900"
                  }`}
                />
              </label>

              <label
                className={`block text-sm font-medium ${
                  isDark ? "text-slate-200" : "text-slate-800"
                }`}
              >
                {slug === "zakat-calculator"
                  ? `Gold & Silver Market Value (${unitLabel})`
                  : `Secondary Amount (${unitLabel}) / Monthly / Sell Price`}
                <input
                  type="number"
                  min={0}
                  value={amountB}
                  onChange={(e) => setAmountB(Number(e.target.value))}
                  className={`mt-1.5 w-full rounded-lg border px-3.5 py-2 text-sm ${
                    isDark
                      ? "border-slate-700 bg-slate-950 text-white"
                      : "border-slate-300 bg-white text-slate-900"
                  }`}
                />
              </label>

              <label
                className={`block text-sm font-medium ${
                  isDark ? "text-slate-200" : "text-slate-800"
                }`}
              >
                {slug === "zakat-calculator"
                  ? `Investments & Business Inventory (${unitLabel})`
                  : "Rate (%) / Gwei Price"}
                <input
                  type="number"
                  min={0}
                  step="0.5"
                  value={rateOrPrice}
                  onChange={(e) => setRateOrPrice(Number(e.target.value))}
                  className={`mt-1.5 w-full rounded-lg border px-3.5 py-2 text-sm ${
                    isDark
                      ? "border-slate-700 bg-slate-950 text-white"
                      : "border-slate-300 bg-white text-slate-900"
                  }`}
                />
              </label>

              <label
                className={`block text-sm font-medium ${
                  isDark ? "text-slate-200" : "text-slate-800"
                }`}
              >
                {slug === "zakat-calculator"
                  ? `Short-Term Debts & Liabilities (${unitLabel})`
                  : "Duration (Years) / Quantity"}
                <input
                  type="number"
                  min={0}
                  step="0.5"
                  value={yearsOrUnits}
                  onChange={(e) => setYearsOrUnits(Number(e.target.value))}
                  className={`mt-1.5 w-full rounded-lg border px-3.5 py-2 text-sm ${
                    isDark
                      ? "border-slate-700 bg-slate-950 text-white"
                      : "border-slate-300 bg-white text-slate-900"
                  }`}
                />
              </label>

              {slug === "zakat-calculator" && (
                <label
                  className={`block text-sm font-medium ${
                    isDark ? "text-slate-200" : "text-slate-800"
                  }`}
                >
                  Nisab Threshold ({unitLabel}) — Silver Standard Default
                  <input
                    type="number"
                    min={0}
                    value={nisabThreshold}
                    onChange={(e) => setNisabThreshold(Number(e.target.value))}
                    className={`mt-1.5 w-full rounded-lg border px-3.5 py-2 text-sm ${
                      isDark
                        ? "border-slate-700 bg-slate-950 text-white"
                        : "border-slate-300 bg-white text-slate-900"
                    }`}
                  />
                </label>
              )}

              {slug === "crypto-profit-calculator" && (
                <label
                  className={`block text-sm font-medium ${
                    isDark ? "text-slate-200" : "text-slate-800"
                  }`}
                >
                  Trading Fee (%)
                  <input
                    type="number"
                    min={0}
                    step="0.1"
                    value={extraPct}
                    onChange={(e) => setExtraPct(Number(e.target.value))}
                    className={`mt-1.5 w-full rounded-lg border px-3.5 py-2 text-sm ${
                      isDark
                        ? "border-slate-700 bg-slate-950 text-white"
                        : "border-slate-300 bg-white text-slate-900"
                    }`}
                  />
                </label>
              )}
            </div>

            <div
              className={`space-y-4 rounded-2xl border p-6 ${
                isDark
                  ? "border-slate-800 bg-slate-900/80"
                  : "border-slate-200 bg-slate-50"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <h2
                  className={`text-lg font-bold ${
                    isDark ? "text-white" : "text-slate-950"
                  }`}
                >
                  Estimated Results ({unitLabel})
                </h2>
                <button
                  type="button"
                  onClick={() => handleCopy(result.copyText)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                    isDark
                      ? "border-slate-700 bg-slate-950 text-slate-200 hover:bg-slate-800"
                      : "border-slate-300 bg-white text-slate-800 hover:bg-slate-100"
                  }`}
                >
                  {copied ? "Copied!" : "Copy Summary"}
                </button>
              </div>

              <div
                className={`rounded-xl border p-4 ${
                  isDark
                    ? "border-emerald-800 bg-emerald-950/60"
                    : "border-emerald-200 bg-emerald-50"
                }`}
              >
                <p
                  className={`text-xs font-semibold uppercase ${
                    isDark ? "text-emerald-300" : "text-emerald-800"
                  }`}
                >
                  {result.primaryLabel}
                </p>
                <p
                  className={`mt-1 text-2xl font-bold ${
                    isDark ? "text-white" : "text-emerald-950"
                  }`}
                >
                  {result.primaryValue}
                </p>
              </div>

              <div
                className={`rounded-xl border p-4 ${
                  isDark
                    ? "border-slate-800 bg-slate-950"
                    : "border-slate-200 bg-white"
                }`}
              >
                <p className="text-xs font-medium uppercase opacity-70">
                  {result.secondaryLabel}
                </p>
                <p className="mt-1 text-lg font-bold">
                  {result.secondaryValue}
                </p>
              </div>

              <div
                className={`rounded-xl border p-4 ${
                  isDark
                    ? "border-slate-800 bg-slate-950"
                    : "border-slate-200 bg-white"
                }`}
              >
                <p className="text-xs font-medium uppercase opacity-70">
                  {result.tertiaryLabel}
                </p>
                <p className="mt-1 text-lg font-bold">
                  {result.tertiaryValue}
                </p>
              </div>

              <div
                className={`rounded-xl border p-4 ${
                  isDark
                    ? "border-slate-800 bg-slate-950"
                    : "border-slate-200 bg-white"
                }`}
              >
                <div className="flex justify-between text-xs font-medium">
                  <span>
                    {result.barLeftLabel} ({result.barLeftPct.toFixed(1)}%)
                  </span>
                  <span>
                    {result.barRightLabel} (
                    {(100 - result.barLeftPct).toFixed(1)}%)
                  </span>
                </div>
                <div
                  className={`mt-2 flex h-3 w-full overflow-hidden rounded-full ${
                    isDark ? "bg-slate-800" : "bg-slate-100"
                  }`}
                >
                  <div
                    className="bg-emerald-600 transition-all"
                    style={{ width: `${result.barLeftPct}%` }}
                  />
                  <div
                    className="bg-sky-500 transition-all"
                    style={{ width: `${100 - result.barLeftPct}%` }}
                  />
                </div>
              </div>

              <p className="text-xs opacity-70">
                For informational and planning purposes only. Consult a qualified
                financial, tax, or religious advisor for specific rules.
              </p>
            </div>
          </div>
        )}

        <section
          className={`mt-12 grid gap-6 rounded-2xl border p-6 md:grid-cols-2 ${
            isDark
              ? "border-slate-800 bg-slate-900/60"
              : "border-slate-200 bg-slate-50"
          }`}
        >
          <div>
            <h2
              className={`text-lg font-bold ${
                isDark ? "text-white" : "text-slate-950"
              }`}
            >
              How to Use &amp; Calculation Formula
            </h2>
            <p
              className={`mt-2 rounded-xl border p-3.5 text-xs leading-relaxed ${
                isDark
                  ? "border-slate-800 bg-slate-950 text-slate-300"
                  : "border-slate-200 bg-white text-slate-700"
              }`}
            >
              <strong className={isDark ? "text-white" : "text-slate-900"}>
                Formula:
              </strong>{" "}
              {info.formulaNote}
            </p>
            <ol
              className={`mt-4 list-decimal space-y-2 pl-5 text-sm ${
                isDark ? "text-slate-300" : "text-slate-700"
              }`}
            >
              {info.howToUse.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>

          <div>
            <h2
              className={`text-lg font-bold ${
                isDark ? "text-white" : "text-slate-950"
              }`}
            >
              Frequently Asked Questions
            </h2>
            <div className="mt-3 space-y-3">
              {info.faqs.map((faq) => (
                <div
                  key={faq.q}
                  className={`rounded-xl border p-3.5 ${
                    isDark
                      ? "border-slate-800 bg-slate-950"
                      : "border-slate-200 bg-white"
                  }`}
                >
                  <h3
                    className={`text-sm font-semibold ${
                      isDark ? "text-white" : "text-slate-900"
                    }`}
                  >
                    {faq.q}
                  </h3>
                  <p
                    className={`mt-1 text-xs leading-relaxed ${
                      isDark ? "text-slate-400" : "text-slate-600"
                    }`}
                  >
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          className={`mt-10 border-t pt-8 ${
            isDark ? "border-slate-800" : "border-slate-200"
          }`}
        >
          <h2
            className={`text-lg font-bold ${
              isDark ? "text-white" : "text-slate-950"
            }`}
          >
            Related Calculators
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {info.related.map((rel) => (
              <Link
                key={rel.slug}
                href={`/calculators/${rel.slug}?currency=${currency}&theme=${theme}`}
                className={`rounded-xl border p-4 text-sm font-semibold hover:border-emerald-500 hover:text-emerald-500 ${
                  isDark
                    ? "border-slate-800 bg-slate-900 text-slate-100"
                    : "border-slate-200 bg-slate-50 text-slate-900"
                }`}
              >
                {rel.name} →
              </Link>
            ))}
          </div>
        </section>

        <footer
          className={`mt-12 border-t pt-8 pb-4 text-sm transition-colors ${
            isDark
              ? "border-slate-800 text-slate-400"
              : "border-slate-200 text-slate-600"
          }`}
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <p>© 2026 FinCalcPro. All rights reserved.</p>
            <div className="flex flex-wrap gap-5">
              <Link
                href={`/?currency=${currency}&theme=${theme}`}
                className="hover:text-emerald-500"
              >
                Home
              </Link>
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
    </main>
  );
}

export default function CalculatorSlugPage() {
  return (
    <Suspense
      fallback={
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 text-sm text-slate-500">
          Loading calculator...
        </main>
      }
    >
      <CalculatorDetailContent />
    </Suspense>
  );
}
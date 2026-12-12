import Link from "next/link";

export default function DisclaimerPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12 text-slate-900">
      <div className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <Link
          href="/"
          className="text-sm font-semibold text-emerald-700 hover:underline"
        >
          ← Back to FinCalcPro
        </Link>
        <h1 className="mt-4 text-3xl font-bold text-slate-950">
          Financial Disclaimer
        </h1>
        <p className="mt-2 text-xs text-slate-500">
          Last Updated: December 2026
        </p>

        <div className="mt-6 space-y-5 text-sm leading-relaxed text-slate-700">
          <p>
            All calculators, formulas, and projections on{" "}
            <strong className="text-slate-950">FinCalcPro</strong> are provided
            strictly for educational, informational, and planning purposes.
            Nothing on this website constitutes certified financial, tax, legal,
            investment, or religious advice.
          </p>
          <p>
            Actual tax obligations, investment returns, loan APR schedules, and
            Zakat eligibility depend on local regulations, live gold/silver
            Nisab rates, and individual circumstances. Always verify final
            figures with a licensed accountant, financial planner, or qualified
            scholar before making financial commitments.
          </p>
        </div>
      </div>
    </main>
  );
}
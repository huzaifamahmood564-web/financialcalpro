import Link from "next/link";

export default function AboutUsPage() {
  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-12">
      <Link
        href="/"
        className="text-sm font-semibold text-emerald-700 hover:underline"
      >
        ← Back to Home
      </Link>

      <h1 className="mt-4 text-3xl font-bold text-slate-950">About FinCalcPro</h1>
      <p className="mt-3 text-slate-600">
        FinCalcPro provides free, fast, and easy-to-use financial calculators for
        taxes, investments, loans, and cryptocurrency planning.
      </p>
      <p className="mt-3 text-sm text-slate-500">
        Disclaimer: Calculations are provided for informational and planning
        purposes only and do not constitute financial, tax, or legal advice.
      </p>
    </main>
  );
}


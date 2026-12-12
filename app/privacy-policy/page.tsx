import Link from "next/link";

export default function PrivacyPolicyPage() {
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
          Privacy Policy
        </h1>
        <p className="mt-2 text-xs text-slate-500">
          Last Updated: December 2026
        </p>

        <div className="mt-6 space-y-5 text-sm leading-relaxed text-slate-700">
          <p>
            At <strong className="text-slate-950">FinCalcPro</strong>, we respect
            your privacy. All financial calculations (including Zakat, tax, SIP,
            mortgage, crypto, and company profit/loss figures) are processed
            directly in your browser. We do not store or sell your personal
            financial inputs on external servers.
          </p>

          <h2 className="text-lg font-bold text-slate-950">
            Cookies &amp; Third-Party Advertising
          </h2>
          <p>
            We may use standard browser storage to remember your display
            preferences and third-party advertising networks such as Google
            AdSense. Third-party vendors, including Google, use cookies to serve
            ads based on prior visits to this or other websites. Users may opt
            out of personalized advertising by visiting Google Ads Settings.
          </p>

          <h2 className="text-lg font-bold text-slate-950">
            Contact Regarding Privacy
          </h2>
          <p>
            If you have any questions about this Privacy Policy, please reach out
            through our{" "}
            <Link
              href="/contact-us"
              className="font-semibold text-emerald-700 hover:underline"
            >
              Contact Us
            </Link>{" "}
            page.
          </p>
        </div>
      </div>
    </main>
  );
}
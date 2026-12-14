import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "FinCalcPro — Zakat, SIP, Tax & Company Profit Calculators",
    template: "%s | FinCalcPro",
  },
  description:
    "Free, fast financial calculators in USD ($) and PKR (Rs) for Zakat with Nisab, SIP wealth growth, compound interest, freelancer tax, loans, crypto, and company profit & loss.",
  keywords: [
    "Zakat Calculator",
    "SIP Calculator",
    "Compound Interest Calculator",
    "Company Profit and Loss Calculator",
    "Freelancer Tax Calculator",
    "Mortgage Calculator",
    "Loan Repayment Calculator",
    "Crypto Profit Calculator",
    "USD PKR Financial Calculator",
  ],
  openGraph: {
    title: "FinCalcPro — Smart Financial Calculators in USD & PKR",
    description:
      "Calculate Zakat with Nisab, SIP returns, compound interest, freelancer tax, and company profit & loss in seconds.",
    type: "website",
    siteName: "FinCalcPro",
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "3D2JwckqW9jAZCjwKOMKHTDz64r2bh217ZZ_qjL98Hw",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} flex min-h-screen flex-col antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
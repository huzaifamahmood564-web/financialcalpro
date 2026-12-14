import type { MetadataRoute } from "next";

const BASE_URL = "https://financialcalpro.vercel.app/";

const CALCULATOR_SLUGS = [
  "zakat-calculator",
  "freelancer-tax-calculator",
  "compound-interest-calculator",
  "sip-calculator",
  "mortgage-calculator",
  "crypto-profit-calculator",
  "loan-repayment-calculator",
  "crypto-gas-fee-calculator",
  "company-profit-loss-calculator",
];

const STATIC_ROUTES = [
  "",
  "/about-us",
  "/privacy-policy",
  "/disclaimer",
  "/contact-us",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));

  const calculatorEntries: MetadataRoute.Sitemap = CALCULATOR_SLUGS.map(
    (slug) => ({
      url: `${BASE_URL}/calculators/${slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    })
  );

  return [...staticEntries, ...calculatorEntries];
}
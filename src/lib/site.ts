/**
 * Business information.
 *
 * Everything in `business` is verified from the public Companies House register
 * (company 04456972) or the company's own Facebook page URL.
 *
 * Phone number, email address and a customer-facing street address could not be
 * verified, so they are deliberately `null`. Fill them in once the business
 * confirms them and they will appear across the header, contact section, footer
 * and structured data automatically.
 */
export const business = {
  name: "Gelder Roofing Ltd",
  shortName: "Gelder Roofing",
  locality: "Bradford",
  region: "West Yorkshire",
  country: "GB",
  companyNumber: "04456972",
  incorporatedYear: "2002",
  facebookUrl: "https://www.facebook.com/p/Gelder-Roofing-Ltd-100056794107235/",
  companiesHouseUrl:
    "https://find-and-update.company-information.service.gov.uk/company/04456972",
  phone: null as string | null, // e.g. "01274 000000" — awaiting confirmation
  email: null as string | null, // e.g. "info@…" — awaiting confirmation
} as const;

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "http://localhost:3000";

export const navLinks = [
  { href: "#top", label: "Home" },
  { href: "#about", label: "About Us" },
  { href: "#services", label: "Roofing Services" },
  { href: "#work", label: "Our Work" },
  { href: "#contact", label: "Contact" },
] as const;

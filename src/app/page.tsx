import { About } from "@/components/About";
import { Approach } from "@/components/Approach";
import { Contact } from "@/components/Contact";
import { CtaBand } from "@/components/CtaBand";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { MobileActionBar } from "@/components/MobileActionBar";
import { Services } from "@/components/Services";
import { WhyChoose } from "@/components/WhyChoose";
import { business, siteUrl } from "@/lib/site";

// Structured data limited to verified facts only.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "RoofingContractor",
  name: business.name,
  url: siteUrl,
  address: {
    "@type": "PostalAddress",
    addressLocality: business.locality,
    addressRegion: business.region,
    addressCountry: business.country,
  },
  foundingDate: business.incorporatedYear,
  identifier: { "@type": "PropertyValue", propertyID: "UK Companies House", value: business.companyNumber },
  sameAs: [business.facebookUrl],
  ...(business.phone ? { telephone: business.phone } : {}),
  ...(business.email ? { email: business.email } : {}),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Header />
      <main id="main">
        <Hero />
        <Approach />
        <Services />
        <About />
        <Gallery />
        <WhyChoose />
        <CtaBand />
        <Contact />
      </main>
      <Footer />
      <MobileActionBar />
    </>
  );
}

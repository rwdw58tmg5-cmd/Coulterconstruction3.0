import type { Metadata } from "next";
import Link from "next/link";
import { QuoteForm } from "@/components/QuoteForm";
import { ServiceGrid } from "@/components/ServiceGrid";
import { contact, faqs, seoKeywords, services } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Residential building, renovations, decks, insurance repairs, bathrooms, laundries, alterations and maintenance across the Bay of Plenty.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Residential Building Services | Coulter Construction Ltd",
    description:
      "New builds, renovations, decks, insurance repairs and residential maintenance in the Bay of Plenty.",
    url: "/services",
    images: [{ url: "/images/figma-service.jpg", width: 546, height: 560 }]
  }
};

export default function ServicesPage() {
  return (
    <main>
      <section className="bg-[#17161c] py-16 text-white md:py-24">
        <div className="container max-w-4xl">
          <p className="eyebrow">Services</p>
          <h1 className="section-title mt-4 font-bold">
            Residential building services for homes that need care and capability.
          </h1>
          <p className="dark-lead mt-8 text-lg leading-8">
            Coulter Construction Ltd works across renovations, repairs, decks, maintenance
            and residential construction projects throughout the Bay of Plenty.
          </p>
        </div>
      </section>

      <section className="bg-[var(--stone)] py-16 md:py-24">
        <div className="container">
          <ServiceGrid />
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="container grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow">How We Work</p>
            <h2 className="section-heading mt-4 font-bold">Clear process, tidy execution.</h2>
          </div>
          <div className="grid gap-4">
            {services.slice(0, 4).map((service, index) => (
              <details key={service.title} className="rounded-[8px] border border-black/10 p-5" open={index === 0}>
                <summary className="cursor-pointer text-xl font-bold">{service.title}</summary>
                <p className="mt-4 text-sm leading-6 text-black/65">{service.summary}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#17161c] py-16 text-white md:py-24">
        <div className="container grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {seoKeywords.map((keyword) => (
            <p key={keyword} className="rounded-[8px] border border-white/12 p-4 text-sm font-semibold text-white/75">
              {keyword}
            </p>
          ))}
        </div>
      </section>

      <section className="bg-[var(--stone)] py-16 md:py-24">
        <div className="container grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="eyebrow">Ready to Start</p>
            <h2 className="section-heading mt-4 font-bold">Talk through your project with Caleb.</h2>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href={contact.phoneHref} className="btn btn-dark">Call {contact.phone}</a>
              <Link href="/contact" className="btn btn-outline">Contact Page</Link>
            </div>
          </div>
          <div className="card p-6 md:p-8">
            <QuoteForm compact />
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container grid gap-3">
          {faqs.map((faq) => (
            <details key={faq.question} className="rounded-[8px] bg-[var(--stone)] p-5">
              <summary className="cursor-pointer font-bold">{faq.question}</summary>
              <p className="mt-3 text-sm leading-6 text-black/65">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}

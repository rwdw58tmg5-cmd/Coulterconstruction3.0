import type { Metadata } from "next";
import { QuoteForm } from "@/components/QuoteForm";
import { contact, faqs } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Caleb Coulter at Coulter Construction Ltd for residential building, renovations, decks and repairs in the Bay of Plenty.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Coulter Construction Ltd",
    description:
      "Request a quote from Caleb Coulter for residential building work in the Bay of Plenty.",
    url: "/contact",
    images: [{ url: "/images/coulter-logo-transparent.png", width: 963, height: 649 }]
  }
};

export default function ContactPage() {
  const mapsUrl = `https://www.google.com/maps?q=${encodeURIComponent(contact.mapsQuery)}&output=embed`;

  return (
    <main>
      <section className="bg-[#17161c] py-16 text-white md:py-24">
        <div className="container max-w-4xl">
          <p className="eyebrow">Contact</p>
          <h1 className="section-title mt-4 font-bold">
            Request a quote for your Bay of Plenty project.
          </h1>
          <p className="dark-lead mt-8 text-lg leading-8">
            Tell Caleb what you are planning and Coulter Construction Ltd will come back to you
            with the next steps.
          </p>
        </div>
      </section>

      <section className="bg-[var(--stone)] py-16 md:py-24">
        <div className="container grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="eyebrow">Business Details</p>
            <h2 className="section-heading mt-4 font-bold">{contact.business}</h2>
            <div className="mt-8 grid gap-4 text-base leading-7 text-black/70">
              <p><span className="font-bold text-black">Owner:</span> {contact.owner}</p>
              <p><span className="font-bold text-black">Service Area:</span> {contact.location}</p>
              <a className="font-bold text-black" href={contact.phoneHref}>{contact.phone}</a>
              <a className="font-bold text-black" href={contact.emailHref}>{contact.email}</a>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={contact.phoneHref} className="btn btn-dark">Click to Call</a>
              <a href={contact.emailHref} className="btn btn-outline">Email Caleb</a>
            </div>
          </div>
          <div className="card p-6 md:p-8">
            <QuoteForm />
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="container">
          <p className="eyebrow">Service Area</p>
          <h2 className="section-heading mt-4 font-bold">Working across the Bay of Plenty.</h2>
          <div className="mt-8 overflow-hidden rounded-[8px] border border-black/10">
            <iframe
              title="Google Map showing Bay of Plenty, New Zealand"
              src={mapsUrl}
              className="h-[420px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <section className="bg-[var(--stone)] py-16">
        <div className="container grid gap-3">
          {faqs.map((faq) => (
            <details key={faq.question} className="rounded-[8px] bg-white p-5">
              <summary className="cursor-pointer font-bold">{faq.question}</summary>
              <p className="mt-3 text-sm leading-6 text-black/65">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}

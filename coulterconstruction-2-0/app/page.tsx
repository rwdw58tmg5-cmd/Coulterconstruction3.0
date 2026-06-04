import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ProjectGallery } from "@/components/ProjectGallery";
import { QuoteForm } from "@/components/QuoteForm";
import { ServiceGrid } from "@/components/ServiceGrid";
import { contact, faqs, testimonials } from "@/lib/content";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    title: "Coulter Construction Ltd | Bay of Plenty Residential Builder",
    description:
      "Design-led residential building, renovations, decks and repairs across the Bay of Plenty.",
    url: "/",
    images: [{ url: "/images/figma-hero.jpg", width: 1360, height: 330 }]
  }
};

export default function Home() {
  return (
    <main>
      <section className="bg-[#17161c] px-5 py-8 text-white md:px-10">
        <div className="wide-container grid min-h-[680px] overflow-hidden rounded-[12px] bg-[#202026] lg:grid-cols-[1.05fr_0.95fr]">
          <div className="flex flex-col justify-end p-8 md:p-14">
            <p className="eyebrow">Bay of Plenty Residential Builder</p>
            <h1 className="section-title mt-5 max-w-4xl font-bold">
              Built to last. Crafted for Bay of Plenty living.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-white/72">
              Coulter Construction Ltd delivers residential building, renovations, decks,
              insurance repairs and maintenance with clear communication and tidy workmanship.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="btn btn-light">Request a Quote</Link>
              <a href={contact.phoneHref} className="btn btn-outline-light">Call {contact.phone}</a>
            </div>
          </div>
          <div className="relative min-h-[360px] lg:min-h-full">
            <Image
              src="/images/figma-hero.jpg"
              alt="Modern residential home by Coulter Construction Ltd"
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="container grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <div>
            <p className="eyebrow">About Coulter Construction</p>
            <h2 className="section-heading mt-4 font-bold">
              Young energy, sharp thinking and detail-first workmanship.
            </h2>
          </div>
          <div>
            <p className="lead">
              Founded by Caleb Coulter, Coulter Construction Ltd is a modern Bay of Plenty
              building company with a hands-on, personable approach to homes of every scale.
            </p>
            <Link href="/about" className="btn btn-dark mt-7">Meet Caleb</Link>
          </div>
        </div>
      </section>

      <section className="bg-[var(--stone)] py-16 md:py-24">
        <div className="container">
          <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">Services</p>
              <h2 className="section-heading mt-4 font-bold">Residential building services.</h2>
            </div>
            <Link href="/services" className="btn btn-outline">View All Services</Link>
          </div>
          <ServiceGrid compact />
        </div>
      </section>

      <section className="bg-[#17161c] py-16 text-white md:py-24">
        <div className="container">
          <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">Project Gallery</p>
              <h2 className="section-heading mt-4 font-bold">Recent residential work.</h2>
            </div>
            <Link href="/projects" className="btn btn-light">View Gallery</Link>
          </div>
          <ProjectGallery limit={2} />
        </div>
      </section>

      <section id="testimonials" className="bg-[var(--olive)] py-16 text-white md:py-24">
        <div className="container">
          <p className="eyebrow">Testimonials</p>
          <h2 className="section-heading mt-4 font-bold">Trusted by local homeowners.</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <article key={testimonial.name} className="rounded-[8px] border border-white/12 bg-white/6 p-6">
                <p className="text-base leading-7 text-white/82">&ldquo;{testimonial.quote}&rdquo;</p>
                <p className="mt-6 font-bold">{testimonial.name}</p>
                <p className="mt-1 text-sm text-white/55">{testimonial.project} - {testimonial.location}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="container grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow">FAQ</p>
            <h2 className="section-heading mt-4 font-bold">Common project questions.</h2>
          </div>
          <div className="grid gap-3">
            {faqs.map((faq, index) => (
              <details key={faq.question} className="rounded-[8px] border border-black/10 bg-[var(--stone)] p-5" open={index === 0}>
                <summary className="cursor-pointer font-bold">{faq.question}</summary>
                <p className="mt-4 text-sm leading-6 text-black/65">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--stone)] py-16 md:py-24">
        <div className="container grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="eyebrow">Request a Quote</p>
            <h2 className="section-heading mt-4 font-bold">Tell Caleb about your project.</h2>
            <div className="mt-7 grid gap-3 text-black/70">
              <a className="font-bold text-black" href={contact.phoneHref}>{contact.phone}</a>
              <a className="font-bold text-black" href={contact.emailHref}>{contact.email}</a>
              <p>{contact.location}</p>
            </div>
          </div>
          <div className="card p-6 md:p-8">
            <QuoteForm />
          </div>
        </div>
      </section>
    </main>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { contact, faqs, testimonials } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Caleb Coulter and Coulter Construction Ltd, a residential builder serving the Bay of Plenty.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Coulter Construction Ltd",
    description:
      "Meet Caleb Coulter, owner of Coulter Construction Ltd in the Bay of Plenty.",
    url: "/about",
    images: [{ url: "/images/figma-founder.jpg", width: 545, height: 545 }]
  }
};

export default function AboutPage() {
  return (
    <main>
      <section className="bg-[#17161c] py-16 text-white md:py-24">
        <div className="container max-w-4xl">
          <p className="eyebrow">About Coulter Construction Ltd</p>
          <h1 className="section-title mt-4 font-bold">
            A modern Bay of Plenty builder with a practical, detail-first approach.
          </h1>
          <p className="dark-lead mt-8 text-lg leading-8">
            Coulter Construction Ltd is led by {contact.owner} and exists to make residential
            building work feel clear, considered and well controlled.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="container grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <Image
            src="/images/figma-founder.jpg"
            alt="Caleb Coulter, owner of Coulter Construction Ltd"
            width={545}
            height={545}
            className="aspect-square w-full rounded-[8px] object-cover grayscale"
          />
          <div>
            <p className="eyebrow">Meet the Owner</p>
            <h2 className="section-heading mt-4 font-bold">Hi, I&apos;m Caleb Coulter.</h2>
            <div className="prose-copy mt-7 grid gap-5">
              <p>
                I started Coulter Construction Ltd because I care about doing residential
                building work properly. I bring energy, fresh ideas and practical problem solving
                to every project.
              </p>
              <p>
                From the first conversation to the final clean-up, my goal is to keep clients
                informed, protect the home, and deliver workmanship that feels tidy, robust and
                well considered.
              </p>
            </div>
            <Link href="/contact" className="btn btn-dark mt-8">Request a Quote</Link>
          </div>
        </div>
      </section>

      <section className="bg-[var(--stone)] py-16 md:py-24">
        <div className="container grid gap-6 md:grid-cols-3">
          {["Quality workmanship", "Clear communication", "Respect for your home"].map((value) => (
            <article key={value} className="card p-6">
              <h3 className="text-xl font-bold">{value}</h3>
              <p className="mt-4 text-sm leading-6 text-black/65">
                Practical building standards, honest advice and a detail-focused finish from
                start to finish.
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="container">
          <p className="eyebrow">Client Feedback</p>
          <h2 className="section-heading mt-4 font-bold">What clients remember.</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <article key={testimonial.name} className="rounded-[8px] border border-black/10 p-6">
                <p className="text-sm leading-6 text-black/70">&ldquo;{testimonial.quote}&rdquo;</p>
                <p className="mt-5 font-bold">{testimonial.name}</p>
              </article>
            ))}
          </div>
          <div className="mt-12 grid gap-3">
            {faqs.slice(0, 2).map((faq) => (
              <details key={faq.question} className="rounded-[8px] bg-[var(--stone)] p-5">
                <summary className="cursor-pointer font-bold">{faq.question}</summary>
                <p className="mt-3 text-sm leading-6 text-black/65">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

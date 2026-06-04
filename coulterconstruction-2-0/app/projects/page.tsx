import type { Metadata } from "next";
import Link from "next/link";
import { ProjectGallery } from "@/components/ProjectGallery";
import { testimonials } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Project gallery for Coulter Construction Ltd, including residential builds, renovations, decks and outdoor living projects in the Bay of Plenty.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Projects | Coulter Construction Ltd",
    description:
      "View residential building and renovation work by Coulter Construction Ltd in the Bay of Plenty.",
    url: "/projects",
    images: [{ url: "/images/figma-project-waihi.jpg", width: 500, height: 410 }]
  }
};

export default function ProjectsPage() {
  return (
    <main>
      <section className="bg-[#17161c] py-16 text-white md:py-24">
        <div className="container max-w-4xl">
          <p className="eyebrow">Projects</p>
          <h1 className="section-title mt-4 font-bold">
            Project gallery for residential building work across the Bay of Plenty.
          </h1>
          <p className="dark-lead mt-8 text-lg leading-8">
            A selection of new build, renovation, deck and residential project work, presented
            with a focus on workmanship, finish and liveability.
          </p>
        </div>
      </section>

      <section className="bg-[var(--stone)] py-16 md:py-24">
        <div className="container">
          <ProjectGallery />
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="container">
          <p className="eyebrow">Testimonials</p>
          <h2 className="section-heading mt-4 font-bold">What clients say after the work is done.</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <article key={testimonial.name} className="rounded-[8px] border border-black/10 p-6">
                <p className="text-sm leading-6 text-black/70">&ldquo;{testimonial.quote}&rdquo;</p>
                <p className="mt-5 font-bold">{testimonial.name}</p>
                <p className="mt-1 text-xs text-black/50">{testimonial.project} - {testimonial.location}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#17161c] py-16 text-white">
        <div className="container flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="eyebrow">Your Home Next</p>
            <h2 className="mt-3 text-3xl font-bold">Planning a renovation, deck or repair?</h2>
          </div>
          <Link href="/contact" className="btn btn-light">Request a Quote</Link>
        </div>
      </section>
    </main>
  );
}

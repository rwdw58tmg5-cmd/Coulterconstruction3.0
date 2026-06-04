import Image from "next/image";
import Link from "next/link";
import { projects } from "@/lib/content";

export function ProjectGallery({ limit }: { limit?: number }) {
  const visibleProjects = typeof limit === "number" ? projects.slice(0, limit) : projects;

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {visibleProjects.map((project) => (
        <article key={project.title} className="card overflow-hidden">
          <Image
            src={project.image}
            alt={`${project.title} by Coulter Construction Ltd`}
            width={900}
            height={680}
            className="aspect-[1.35] w-full object-cover"
          />
          <div className="p-6">
            <p className="eyebrow">{project.category}</p>
            <h3 className="mt-3 text-2xl font-bold">{project.title}</h3>
            <p className="mt-2 text-sm font-semibold text-black/55">{project.location}</p>
            <p className="mt-4 text-sm leading-6 text-black/65">{project.description}</p>
            <Link href="/contact" className="btn btn-outline mt-6">
              Discuss a Similar Project
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";
import { services } from "@/lib/content";

export function ServiceGrid({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? "grid gap-4 md:grid-cols-3" : "grid gap-6 md:grid-cols-2 lg:grid-cols-3"}>
      {services.map((service) => (
        <article key={service.title} className="card overflow-hidden">
          {!compact && (
            <Image
              src={service.image}
              alt={`${service.title} by Coulter Construction Ltd`}
              width={720}
              height={520}
              className="aspect-[1.45] w-full object-cover"
            />
          )}
          <div className="p-6">
            <h3 className="text-xl font-bold">{service.title}</h3>
            <p className="mt-4 text-sm leading-6 text-black/65">{service.summary}</p>
            <Link href="/contact" className="btn btn-outline mt-6">
              Request a Quote
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

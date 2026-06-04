import Image from "next/image";
import Link from "next/link";
import { contact, navItems, services } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="bg-[#17161c] py-12 text-white">
      <div className="container">
        <div className="grid gap-10 border-b border-white/12 pb-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
          <div>
            <Image
              src="/images/coulter-logo-transparent.png"
              alt="Coulter Construction"
              width={963}
              height={649}
              className="h-auto w-[132px]"
            />
            <p className="mt-5 max-w-md text-sm leading-7 text-white/65">
              Residential building, renovations, decks, insurance repairs and maintenance
              across the Bay of Plenty, New Zealand.
            </p>
          </div>
          <div>
            <p className="eyebrow">Contact</p>
            <div className="mt-4 grid gap-2 text-sm text-white/72">
              <a href={contact.emailHref}>{contact.email}</a>
              <a href={contact.phoneHref}>{contact.phone}</a>
              <p>{contact.location}</p>
            </div>
          </div>
          <div>
            <p className="eyebrow">Pages</p>
            <div className="mt-4 grid grid-cols-2 gap-2 text-sm text-white/72">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href} className="hover:text-white">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className="grid gap-6 border-b border-white/12 py-8 md:grid-cols-3">
          {services.slice(0, 3).map((service) => (
            <p key={service.title} className="text-sm font-semibold text-white/70">
              {service.title}
            </p>
          ))}
        </div>
        <div className="flex flex-col gap-4 pt-8 text-xs text-white/45 md:flex-row md:items-center md:justify-between">
          <p>&copy; {new Date().getFullYear()} {contact.business}. All rights reserved.</p>
          <p>{contact.domain}</p>
        </div>
      </div>
    </footer>
  );
}

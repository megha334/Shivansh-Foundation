"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Heart } from "lucide-react";

type NavigationLink = readonly [label: string, href: string];

const links: readonly NavigationLink[] = [
  ["Home", "/"], ["About Us", "/about"], ["Our Initiatives", "/initiatives"],
  ["Our Projects", "/projects"], ["Gallery", "/gallery"], ["Contact", "/contact"]
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-[#fffefa]/95 backdrop-blur-md">
      <div className="container flex h-[76px] items-center justify-between gap-5">
        <Link href="/" className="flex min-w-fit items-center gap-2.5">
          <span className="relative grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-full border border-gold/40 bg-white">
            <Image src="/logo.png" alt="Shivansh Foundation logo" fill sizes="44px" className="object-contain p-0.5"/>
          </span>
          <span className="leading-tight">
            <span className="block font-serif text-[17px] font-bold text-forest">Shivansh Foundation</span>
            <span className="block text-[9px] tracking-[.13em] text-stone-500">सेवा • समर्पण • संवेदना</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-7 lg:flex">
          {links.map(([label, href]) => <Link
            key={label}
            href={href}
            aria-current={isActive(href) ? "page" : undefined}
            className={`relative text-[11px] font-semibold transition after:absolute after:-bottom-2 after:left-0 after:h-[2px] after:rounded-full after:bg-gold after:transition-all ${
              isActive(href)
                ? "text-forest after:w-full"
                : "text-stone-600 hover:text-forest after:w-0 hover:after:w-full"
            }`}
          >
            {label}
          </Link>)}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/donate" className="btn btn-primary !px-5 !py-3"><Heart size={13}/> Donate Now</Link>
        </div>
        <button aria-label="Toggle navigation" onClick={() => setOpen(!open)} className="grid h-10 w-10 place-items-center rounded-full border border-stone-200 text-forest lg:hidden">
          {open ? <X size={20}/> : <Menu size={20}/>}
        </button>
      </div>
      {open && <nav className="border-t border-stone-100 bg-[#fffefa] px-6 py-4 lg:hidden">
        <div className="mx-auto flex max-w-xl flex-col gap-4">
          {links.map(([label, href]) => <Link
            onClick={() => setOpen(false)}
            key={label}
            href={href}
            aria-current={isActive(href) ? "page" : undefined}
            className={`border-l-2 pl-3 text-sm font-semibold ${
              isActive(href)
                ? "border-gold text-forest"
                : "border-transparent text-stone-700"
            }`}
          >
            {label}
          </Link>)}
          <Link onClick={() => setOpen(false)} href="/donate" className="btn btn-primary w-fit">Donate Now <Heart size={14}/></Link>
        </div>
      </nav>}
    </header>
  );
}

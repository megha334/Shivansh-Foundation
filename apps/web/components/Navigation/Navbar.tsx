"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, Heart } from "lucide-react"

type NavigationLink = readonly [label: string, href: string]

const links: readonly NavigationLink[] = [
  ["Home", "/"],
  ["About Us", "/about"],
  ["Our Initiatives", "/initiatives"],
  ["Our Projects", "/projects"],
  ["Gallery", "/gallery"],
  ["Contact", "/contact"],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`)

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#173D32]/95 text-white shadow-lg shadow-black/10 backdrop-blur-xl">
      <div className="container flex h-[82px] items-center justify-between gap-5">
        {/* LOGO */}
        <Link href="/" className="flex min-w-fit items-center gap-3">
          <span className="relative grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-full border border-[#D5AD62]/70 bg-white">
            <Image
              src="/logo.png"
              alt="Shivansh Foundation logo"
              fill
              sizes="48px"
              className="object-contain p-0.5"
            />
          </span>

          <span className="leading-tight">
            <span className="block font-serif text-[17px] font-bold tracking-wide text-white">
              Shivansh Foundation
            </span>
            <span className="block pt-1 text-[9px] tracking-[.15em] text-[#D5AD62]">
              सेवा • समर्पण • संवेदना
            </span>
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-2 lg:flex">
          {links.map(([label, href]) => {
            const active = isActive(href)

            return (
              <Link
                key={label}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`relative rounded-full px-3.5 py-2.5 text-[11px] font-semibold tracking-wide transition-all duration-300 ${
                  active
                    ? "bg-[#D5AD62] text-[#173D32] shadow-md shadow-black/10"
                    : "text-white/80 hover:bg-white/10 hover:text-[#E5C47F]"
                }`}
              >
                {label}
              </Link>
            )
          })}
        </nav>

        {/* DONATE BUTTON */}
        <div className="hidden items-center lg:flex">
          <Link
            href="/donate"
            className="inline-flex items-center gap-2 rounded-full bg-[#D5AD62] px-5 py-3 text-xs font-bold text-[#173D32] shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#E5C47F] hover:shadow-lg"
          >
            <Heart size={14} fill="currentColor" />
            Donate Now
          </Link>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white transition hover:bg-white/10 lg:hidden"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      {open && (
        <nav className="border-t border-white/10 bg-[#173D32] px-6 py-5 lg:hidden">
          <div className="mx-auto flex max-w-xl flex-col gap-2">
            {links.map(([label, href]) => {
              const active = isActive(href)

              return (
                <Link
                  key={label}
                  href={href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-lg border-l-[3px] px-4 py-3 text-sm font-semibold transition-all ${
                    active
                      ? "border-[#D5AD62] bg-white/10 text-[#E5C47F]"
                      : "border-transparent text-white/80 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {label}
                </Link>
              )
            })}

            <Link
              href="/donate"
              onClick={() => setOpen(false)}
              className="mt-3 inline-flex w-fit items-center gap-2 rounded-full bg-[#D5AD62] px-5 py-3 text-sm font-bold text-[#173D32] transition hover:bg-[#E5C47F]"
            >
              <Heart size={15} fill="currentColor" />
              Donate Now
            </Link>
          </div>
        </nav>
      )}
    </header>
  )
}

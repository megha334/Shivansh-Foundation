"use client"

import { motion } from "framer-motion"
import Link from "next/link"

const initiatives = [
  { title: "Gau Seva", href: "/initiatives" },
  { title: "Bhojan Seva", href: "/initiatives" },
  { title: "Jal Seva", href: "/initiatives" },
  { title: "Swasthya Seva", href: "/initiatives" },
  { title: "Vriddh Jan Seva", href: "/initiatives" },
  { title: "Shiksha Seva", href: "/initiatives" },
  { title: "Adhyatmik Dharm Jagran", href: "/initiatives" },
]

export default function HomeCarousel() {
  const items = [...initiatives, ...initiatives]

  return (
    <section className="bg-[#F8F6EF] px-4 py-5">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-full border border-[#DDA13A]/50 bg-white py-3 shadow-sm">
          <motion.div
            className="flex w-max items-center gap-10"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              duration: 28,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {items.map((item, index) => (
              <Link
                key={index}
                href={item.href}
                className="group flex shrink-0 items-center gap-3 text-sm font-medium text-[#20543F] transition-colors hover:text-[#DDA13A]"
              >
                <span className="text-[#DDA13A]">✦</span>
                <span className="whitespace-nowrap">{item.title}</span>
              </Link>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

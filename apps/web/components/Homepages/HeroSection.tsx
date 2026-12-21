"use client"

import { motion } from "framer-motion"
import { ArrowRight, Heart } from "lucide-react"
import Link from "next/link"

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-[480px] items-start overflow-hidden bg-[#1c3528] md:min-h-[520px]"
    >
      {/* Background Image */}
      <div className="absolute inset-0 bg-[url('/herobanner.png')] bg-cover bg-center" />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#10291f]/90 via-[#142c22]/70 to-[#142c22]/25" />

      {/* Hero Content */}
      <div className="relative z-10 container py-14 text-white md:py-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-4 flex items-center gap-2 text-[10px] font-bold tracking-[.22em] text-[#f3c66e] uppercase">
            <span className="bg-gold h-px w-7" />
            Serving with compassion
          </p>

          <h1 className="max-w-[680px] font-serif text-4xl leading-[1.16] font-bold tracking-tight md:text-6xl">
            करुणा से सेवा तक, हर जीवन के लिए एक संकल्प।
          </h1>

          <p className="mt-5 max-w-[540px] text-sm leading-7 text-white/80 md:text-base">
            गौ सेवा से लेकर समाज के वंचित वर्गों तक, हमारा उद्देश्य हर जीवन में आशा, सम्मान
            और खुशहाली लाना है।
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/donate" className="btn btn-gold">
              <Heart size={14} />
              Support Our Mission
            </Link>

            <Link
              href="/initiatives"
              className="btn hover:text-forest border border-white/60 text-white hover:bg-white"
            >
              Explore Our Work
              <ArrowRight size={14} />
            </Link>
          </div>
        </motion.div>
      </div>

      <div className="absolute right-8 bottom-6 hidden text-[9px] tracking-[.2em] text-white/65 uppercase md:block">
        Compassion in action · Agra, India
      </div>
    </section>
  )
}

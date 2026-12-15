"use client"

import { useState } from "react"
import Link from "next/link"
import {
  ArrowRight,
  HandHeart,
  Heart,
  Quote,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Star,
} from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"

const testimonials = [
  {
    quote:
      "When an injured cow was struck near the highway, the Shivansh rescue ambulance arrived within thirty minutes. Watching her walk again at Gau Seva Dham restored my faith in community action.",
    name: "Dr. Kavita Sharma",
    role: "Volunteer Veterinarian, Agra",
    initials: "KS",
  },
  {
    quote:
      "Mata Singharni Devi Rasoi serves warm clean meals with genuine respect. For the elderly residents in our village, this kitchen is both nourishment and family.",
    name: "Rameshwar Prasad",
    role: "Community Elder, Sikandra",
    initials: "RP",
  },
  {
    quote:
      "Teaching at the foundation's evening learning centre has shown me how much courage young minds thrive when given simple books, light, and encouragement.",
    name: "Arjun Verma",
    role: "Education Volunteer",
    initials: "AV",
  },
]

const waysToHelp = [
  "Serve at our Gaushala",
  "Support food distribution",
  "Teach and mentor children",
]

export default function Contact() {
  const [activeIndex, setActiveIndex] = useState(0)

  const currentTestimonial = testimonials[activeIndex] ?? testimonials[0]!

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length)
  }

  const previousTestimonial = () => {
    setActiveIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    )
  }

  return (
    <main className="overflow-hidden bg-[#F7F5EF] text-[#263B2D]">
      {/* VOLUNTEER SECTION */}
      <section className="relative overflow-hidden bg-[#E6ECE3] py-12 md:py-16">
        {/* Background Decorations */}
        <div className="pointer-events-none absolute inset-0 [background-image:radial-gradient(#42664e_1px,transparent_1px)] [background-size:20px_20px] opacity-30" />

        <div className="pointer-events-none absolute -top-28 -right-24 h-80 w-80 rounded-full border border-[#B8C7B5]/60" />
        <div className="pointer-events-none absolute -top-16 -right-12 h-56 w-56 rounded-full border border-[#B8C7B5]/50" />

        <div className="relative container mx-auto px-5">
          <div className="grid items-center gap-9 lg:grid-cols-[1.1fr_0.9fr]">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#B6C5B1] bg-white/70 px-4 py-2">
                <HandHeart size={14} className="text-[#A47736]" />
                <span className="text-[10px] font-bold tracking-[0.2em] text-[#526C55] uppercase">
                  Be a Part of Something Good
                </span>
              </div>

              <h1 className="max-w-2xl font-serif text-3xl leading-tight font-bold text-[#263B2D] md:text-5xl">
                बदलाव का हिस्सा
                <span className="block text-[#A47736]">बनें।</span>
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-7 text-stone-600 md:text-base">
                Your time, kindness and support can make a meaningful
                difference. Join hands with Shivansh Foundation to bring hope,
                care and dignity into more lives.
              </p>

              {/* Ways to Help */}
              <div className="mt-6 flex flex-wrap gap-2">
                {waysToHelp.map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.12 }}
                    className="flex items-center gap-2 rounded-full border border-[#C7D2C2] bg-white/70 px-3 py-2"
                  >
                    <Heart size={12} className="text-[#B78B43]" />
                    <span className="text-[10px] font-semibold text-[#465B49]">
                      {item}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#FFC247] px-6 py-3 text-xs font-bold text-[#263B2D] shadow-md shadow-[#B78B43]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#FFD36B] hover:shadow-lg"
                >
                  <HandHeart size={16} />
                  Become a Volunteer
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>

                <Link
                  href="/initiatives"
                  className="group inline-flex items-center gap-2 rounded-full border border-[#536C57] bg-transparent px-6 py-3 text-xs font-bold text-[#344C39] transition-all duration-300 hover:bg-[#263B2D] hover:text-white"
                >
                  Explore Our Work
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </motion.div>

            {/* Right Visual Panel */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="relative overflow-hidden rounded-2xl bg-[#263B2D] p-6 text-white shadow-xl md:p-8">
                <div className="absolute -top-12 -right-12 h-48 w-48 rounded-full border border-white/10" />
                <div className="absolute -top-6 -right-6 h-32 w-32 rounded-full border border-white/10" />

                <div className="relative">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-[#FFC247] text-[#263B2D]">
                    <Sparkles size={22} />
                  </div>

                  <p className="text-[10px] font-bold tracking-[0.2em] text-[#FFD36B] uppercase">
                    Together We Can
                  </p>

                  <h2 className="mt-3 font-serif text-2xl leading-snug md:text-3xl">
                    A little kindness can create a lifetime of change.
                  </h2>

                  <div className="my-6 h-px bg-white/20" />

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <HandHeart size={20} className="mb-2 text-[#FFD36B]" />
                      <p className="text-xs font-bold">Give Your Time</p>
                      <p className="mt-1 text-[10px] text-white/60">
                        Be there when someone needs you.
                      </p>
                    </div>

                    <div>
                      <Heart size={20} className="mb-2 text-[#FFD36B]" />
                      <p className="text-xs font-bold">Spread Compassion</p>
                      <p className="mt-1 text-[10px] text-white/60">
                        Make kindness a part of everyday life.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-4 -left-3 hidden rounded-xl border border-[#E8D9B9] bg-[#FFF9EC] px-4 py-3 shadow-lg sm:block">
                <p className="font-serif text-sm font-bold text-[#344C39]">
                  सेवा ही सबसे बड़ा धर्म है।
                </p>
                <p className="mt-1 text-[9px] tracking-wider text-[#A47736] uppercase">
                  Serve with Love
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="relative overflow-hidden bg-[#F7F5EF] py-12 md:py-16">
        <div className="pointer-events-none absolute bottom-0 -left-24 h-64 w-64 rounded-full border border-[#D8C8A8]/40" />

        <div className="relative container mx-auto px-5">
          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8 text-center"
          >
            <div className="mb-3 inline-flex items-center gap-2">
              <span className="h-px w-8 bg-[#B78B43]" />
              <span className="text-[10px] font-bold tracking-[0.22em] text-[#A47736] uppercase">
                Stories of Change
              </span>
              <span className="h-px w-8 bg-[#B78B43]" />
            </div>

            <h2 className="font-serif text-2xl font-bold text-[#263B2D] md:text-4xl">
              Voices from the Community
            </h2>

            <p className="mx-auto mt-3 max-w-lg text-xs leading-6 text-stone-600 md:text-sm">
              Real experiences, heartfelt stories and the impact of coming
              together for a better tomorrow.
            </p>
          </motion.div>

          {/* Interactive Testimonial */}
          <div className="mx-auto max-w-4xl">
            <div className="relative overflow-hidden rounded-2xl bg-[#263B2D] p-6 shadow-xl md:p-10">
              {/* Decorative Quotes */}
              <div className="pointer-events-none absolute -top-12 -right-4 font-serif text-[200px] leading-none text-white/[0.04]">
                ”
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, x: 35 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -35 }}
                  transition={{ duration: 0.35 }}
                  className="relative"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FFC247] text-[#263B2D]">
                      <Quote size={22} />
                    </div>

                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          size={13}
                          fill="currentColor"
                          className="text-[#FFD36B]"
                        />
                      ))}
                    </div>
                  </div>

                  <p className="min-h-[120px] font-serif text-lg leading-8 text-white md:text-2xl md:leading-10">
                    “{currentTestimonial.quote}”
                  </p>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E6C57C] bg-[#FFF1D8] text-sm font-bold text-[#76501F]">
                        {currentTestimonial.initials}
                      </div>

                      <div>
                        <h3 className="text-sm font-bold text-white">
                          {currentTestimonial.name}
                        </h3>
                        <p className="mt-1 text-[10px] text-white/60">
                          {currentTestimonial.role}
                        </p>
                      </div>
                    </div>

                    <div className="text-xs font-semibold tracking-widest text-[#FFD36B]">
                      0{activeIndex + 1} / 0{testimonials.length}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Slider Controls */}
              <div className="mt-6 flex items-center justify-between">
                {/* Pagination Dots */}
                <div className="flex items-center gap-2">
                  {testimonials.map((item, index) => (
                    <button
                      key={item.name}
                      onClick={() => setActiveIndex(index)}
                      aria-label={`Show testimonial ${index + 1}`}
                      aria-current={activeIndex === index ? "true" : undefined}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        activeIndex === index
                          ? "w-8 bg-[#FFC247]"
                          : "w-2 bg-white/40 hover:bg-white/70"
                      }`}
                    />
                  ))}
                </div>

                {/* Previous / Next */}
                <div className="flex gap-2">
                  <button
                    onClick={previousTestimonial}
                    aria-label="Previous testimonial"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white transition-all hover:border-[#FFC247] hover:bg-[#FFC247] hover:text-[#263B2D]"
                  >
                    <ChevronLeft size={19} />
                  </button>

                  <button
                    onClick={nextTestimonial}
                    aria-label="Next testimonial"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFC247] text-[#263B2D] transition-all hover:bg-[#FFD36B]"
                  >
                    <ChevronRight size={19} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Message */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-7 text-center"
          >
            <p className="font-serif text-base font-bold text-[#344C39] md:text-lg">
              Every act of kindness creates a story worth sharing.
            </p>

            <p className="mt-2 text-[10px] font-semibold tracking-[0.2em] text-[#A47736] uppercase">
              Together in Seva • Together in Humanity
            </p>
          </motion.div>
        </div>
      </section>
    </main>
  )
}

"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  ArrowUpRight,
  ArrowRight,
  Heart,
  HandHeart,
  Leaf,
  Sparkles,
} from "lucide-react"

const values = [
  {
    icon: Heart,
    title: "करुणा",
    subtitle: "Compassion for every life",
  },
  {
    icon: HandHeart,
    title: "सेवा",
    subtitle: "Serving with dedication",
  },
  {
    icon: Leaf,
    title: "समर्पण",
    subtitle: "Creating lasting impact",
  },
]

export default function AboutFoundation() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#F7F5EF] py-10 md:py-16"
    >
      {/* Decorative Background */}
      <div className="pointer-events-none absolute top-10 -right-32 h-80 w-80 rounded-full border border-[#D8C8A8]/40" />
      <div className="pointer-events-none absolute top-20 -right-20 h-60 w-60 rounded-full border border-[#D8C8A8]/30" />

      <div className="relative mx-auto max-w-[1450px] px-5 md:px-10">
        {/* Top Label */}
        <div className="mb-7 flex items-center gap-3">
          <span className="h-px w-10 bg-[#B78B43]" />
          <span className="text-[11px] font-bold tracking-[0.22em] text-[#A47736] uppercase">
            The Story Behind Our Seva
          </span>
        </div>

        {/* Main Story Layout */}
        <div className="grid items-center gap-9 lg:grid-cols-[1.05fr_.95fr] lg:gap-16">
          {/* Left Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative pr-5 pb-7 md:pr-8"
          >
            <div className="relative overflow-hidden rounded-[3px]">
              <Image
                src="https://images.unsplash.com/photo-1546445317-29f4545e9d53?auto=format&fit=crop&w=1200&q=90"
                alt="Cows receiving care at a sanctuary"
                width={1000}
                height={850}
                priority
                className="h-[330px] w-full object-cover transition duration-700 hover:scale-[1.03] md:h-[470px]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#132B1D]/40 to-transparent" />

              <div className="absolute bottom-5 left-5 text-white">
                <p className="text-[10px] font-semibold tracking-[0.2em] text-[#FFE0A0] uppercase">
                  Our Belief
                </p>
                <h3 className="mt-1 font-serif text-2xl font-bold md:text-3xl">
                  सेवा ही संकल्प है।
                </h3>
              </div>
            </div>

            {/* Quote Card */}
            <div className="absolute right-0 -bottom-1 max-w-[230px] border-l-[3px] border-[#C49A4A] bg-[#FFFCF6] px-4 py-4 shadow-[0_8px_25px_rgba(40,40,20,0.12)] md:max-w-[270px] md:px-6 md:py-5">
              <Sparkles size={18} className="mb-2 text-[#B78B43]" />
              <p className="font-serif text-sm leading-relaxed font-bold text-[#263B2D] md:text-base">
                हर जीव की सेवा में ही सच्ची मानवता बसती है।
              </p>
              <p className="mt-2 text-[9px] font-semibold tracking-wider text-stone-500 uppercase">
                The spirit of Shivansh Foundation
              </p>
            </div>

            {/* Decorative Text */}
            <div className="absolute top-10 -left-2 hidden -rotate-90 text-[9px] font-bold tracking-[0.3em] text-[#A47736] uppercase md:block">
              Compassion • Care • Commitment
            </div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="pt-2 lg:pt-0"
          >
            <p className="mb-3 text-[10px] font-bold tracking-[0.22em] text-[#A47736] uppercase">
              About Shivansh Foundation
            </p>

            <h1 className="font-serif text-3xl leading-[1.3] font-bold text-[#24392C] md:text-[43px]">
              एक सोच, अनेक प्रयास,
              <span className="mt-1 block text-[#A47736]">
                समाज के लिए समर्पित।
              </span>
            </h1>

            <div className="my-5 flex items-center gap-3">
              <span className="h-[2px] w-12 bg-[#B78B43]" />
              <span className="text-xs tracking-[0.15em] text-[#A47736]">
                OUR JOURNEY OF COMPASSION
              </span>
            </div>

            <p className="text-[13px] leading-7 text-stone-600 md:text-sm">
              Shivansh Foundation began with a sacred commitment to protect
              abandoned, injured, and starving cows. What started as a heartfelt
              responsibility has grown into a wider mission of compassion,
              dignity and social welfare.
            </p>

            <p className="mt-4 text-[13px] leading-7 text-stone-600 md:text-sm">
              Alongside our Gaushala and veterinary support, we work towards
              community kitchens, education for underprivileged children, rural
              healthcare and environmental initiatives. We believe that true
              seva means uplifting every living being.
            </p>

            {/* Core Values */}
            <div className="mt-7 grid grid-cols-3 gap-3 border-y border-[#E5DCCB] py-5">
              {values.map((value) => {
                const Icon = value.icon

                return (
                  <div key={value.title} className="text-center sm:text-left">
                    <Icon
                      size={21}
                      className="mx-auto mb-2 text-[#A47736] sm:mx-0"
                    />
                    <h3 className="font-serif text-base font-bold text-[#263B2D]">
                      {value.title}
                    </h3>
                    <p className="mt-1 text-[9px] leading-4 text-stone-500 md:text-[10px]">
                      {value.subtitle}
                    </p>
                  </div>
                )
              })}
            </div>

            {/* Bright CTA Buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/initiatives"
                className="inline-flex items-center gap-3 rounded-full bg-[#FFC247] px-6 py-3 text-xs font-extrabold text-[#26351F] shadow-[0_5px_18px_rgba(255,194,71,0.35)] transition duration-300 hover:-translate-y-1 hover:bg-[#FFD36B] hover:shadow-[0_8px_24px_rgba(255,194,71,0.5)]"
              >
                Discover Our Work
                <ArrowUpRight size={16} />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#C58B2B] bg-white px-6 py-3 text-xs font-extrabold text-[#8A5A13] shadow-sm transition duration-300 hover:-translate-y-1 hover:bg-[#FFF0CC] hover:shadow-md"
              >
                Connect With Us
                <ArrowRight size={15} />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Bottom Mission Strip */}
        <div className="mt-12 grid gap-5 bg-[#243B2B] px-6 py-6 md:mt-16 md:grid-cols-[1fr_auto] md:items-center md:px-10">
          <div>
            <p className="text-[10px] font-bold tracking-[0.2em] text-[#E8C783] uppercase">
              Our Purpose
            </p>

            <h2 className="mt-2 font-serif text-xl font-bold text-white md:text-2xl">
              सेवा, संवेदना और समाज के उत्थान का एक निरंतर प्रयास।
            </h2>
          </div>

          <Link
            href="/donate"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-[#FFC247] px-5 py-3 text-xs font-extrabold text-[#26351F] shadow-[0_5px_18px_rgba(255,194,71,0.35)] transition duration-300 hover:-translate-y-1 hover:bg-[#FFD36B] hover:shadow-lg"
          >
            Be a Part of Our Journey
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  )
}

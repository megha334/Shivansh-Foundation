"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useRef } from "react"
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Heart,
  Stethoscope,
  Utensils,
  BookOpen,
  Sprout,
  HandHeart,
  Droplets,
  Sparkles,
} from "lucide-react"

const items = [
  {
    number: "01",
    title: "गौ सेवा एवं गौ संरक्षण",
    sub: "Gau Seva",
    desc: "गौवंश का संरक्षण, घायल गायों का उपचार और सुरक्षित आश्रय की व्यवस्था।",
    detail: "Care • Protection • Compassion",
    img: "photo-1596293646302-da94cd4e4bac",
    icon: Heart,
  },
  {
    number: "02",
    title: "भोजन सेवा",
    sub: "Bhojan Seva",
    desc: "जरूरतमंद परिवारों, बुजुर्गों और असहाय लोगों तक निःशुल्क भोजन पहुँचाना।",
    detail: "Food • Care • Humanity",
    img: "photo-1547592180-85f173990554",
    icon: Utensils,
  },
  {
    number: "03",
    title: "जल सेवा",
    sub: "Jal Seva",
    desc: "स्वच्छ पेयजल, शीतल जल प्याऊ और जल संरक्षण के लिए निरंतर प्रयास।",
    detail: "Water • Life • Sustainability",
    img: "photo-1548839140-29a749e1cf4d",
    icon: Droplets,
  },
  {
    number: "04",
    title: "स्वास्थ्य सेवा",
    sub: "Swasthya Seva",
    desc: "निःशुल्क स्वास्थ्य शिविर, चिकित्सा सहायता और जरूरतमंदों का उपचार।",
    detail: "Health • Wellness • Support",
    img: "photo-1576091160399-112ba8d25d1d",
    icon: Stethoscope,
  },
  {
    number: "05",
    title: "वृद्ध जन सेवा",
    sub: "Vriddh Jan Seva",
    desc: "वृद्धजनों के सम्मान, देखभाल और दैनिक आवश्यकताओं में सहयोग।",
    detail: "Respect • Dignity • Care",
    img: "photo-1511632765486-a01980e01a18",
    icon: HandHeart,
  },
  {
    number: "06",
    title: "शिक्षा सेवा",
    sub: "Shiksha Seva",
    desc: "जरूरतमंद बच्चों को शिक्षा, पुस्तकें और बेहतर भविष्य के अवसर।",
    detail: "Education • Learning • Future",
    img: "photo-1503676260728-1c00da094a0b",
    icon: BookOpen,
  },
  {
    number: "07",
    title: "आध्यात्मिक धर्म जागरण",
    sub: "Adhyatmik Dharm Jagran",
    desc: "सत्संग, धार्मिक आयोजन, संस्कार और आध्यात्मिक जागरूकता का प्रसार।",
    detail: "Faith • Values • Spirituality",
    img: "photo-1604608672516-3d4c8f4b7f4b",
    icon: Sparkles,
  },
]

export default function Initiatives() {
  const sliderRef = useRef<HTMLDivElement>(null)

  const scrollSlider = (direction: "left" | "right") => {
    const slider = sliderRef.current
    if (!slider) return

    const card = slider.querySelector("article")
    if (!card) return

    const gap = parseFloat(getComputedStyle(slider).columnGap) || 0
    const distance = card.getBoundingClientRect().width + gap

    const maxScroll = slider.scrollWidth - slider.clientWidth

    if (direction === "right" && slider.scrollLeft >= maxScroll - 5) {
      slider.scrollTo({ left: 0, behavior: "smooth" })
    } else if (direction === "left" && slider.scrollLeft <= 5) {
      slider.scrollTo({ left: maxScroll, behavior: "smooth" })
    } else {
      slider.scrollBy({
        left: direction === "left" ? -distance : distance,
        behavior: "smooth",
      })
    }
  }

  // Automatic sliding with hover/touch pause
  useEffect(() => {
    const slider = sliderRef.current
    if (!slider) return

    let isPaused = false

    const interval = window.setInterval(() => {
      if (isPaused) return

      const card = slider.querySelector("article")
      if (!card) return

      const gap = parseFloat(getComputedStyle(slider).columnGap) || 0
      const distance = card.getBoundingClientRect().width + gap
      const maxScroll = slider.scrollWidth - slider.clientWidth

      if (slider.scrollLeft >= maxScroll - 5) {
        slider.scrollTo({ left: 0, behavior: "smooth" })
      } else {
        slider.scrollBy({ left: distance, behavior: "smooth" })
      }
    }, 3500)

    const pause = () => {
      isPaused = true
    }

    const resume = () => {
      isPaused = false
    }

    slider.addEventListener("mouseenter", pause)
    slider.addEventListener("mouseleave", resume)
    slider.addEventListener("touchstart", pause)
    slider.addEventListener("touchend", resume)

    return () => {
      window.clearInterval(interval)
      slider.removeEventListener("mouseenter", pause)
      slider.removeEventListener("mouseleave", resume)
      slider.removeEventListener("touchstart", pause)
      slider.removeEventListener("touchend", resume)
    }
  }, [])

  return (
    <section
      id="initiatives"
      className="overflow-hidden bg-[#FCF8F0] py-8 md:py-10"
    >
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 md:px-10">
        {/* Heading */}
        <div className="mb-5 text-center">
          <div className="mb-2 inline-flex items-center gap-2">
            <span className="h-px w-8 bg-[#C49A4A]" />
            <span className="flex items-center gap-2 rounded-full border border-[#C49A4A] bg-[#FFF8E9] px-4 py-1.5 text-[11px] font-semibold tracking-wide text-[#95651F]">
              <Heart size={14} fill="currentColor" />
              Our Initiatives
            </span>
            <span className="h-px w-8 bg-[#C49A4A]" />
          </div>

          <h1 className="font-serif text-2xl font-bold text-[#24392C] md:text-4xl">
            Making a Difference, Together.
          </h1>

          <div className="mx-auto mt-2 h-1 w-16 rounded-full bg-[#C49A4A]" />

          <p className="mx-auto mt-2 max-w-xl text-xs leading-5 text-stone-600 md:text-sm">
            Seven meaningful ways we bring hope, care and opportunity to
            communities.
          </p>
        </div>

        {/* Side Navigation Arrows */}
        <div className="grid grid-cols-[36px_minmax(0,1fr)_36px] items-center gap-2 sm:grid-cols-[44px_minmax(0,1fr)_44px] sm:gap-3">
          <button
            type="button"
            onClick={() => scrollSlider("left")}
            aria-label="Previous initiatives"
            className="z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#DCC9A8] bg-white text-[#795522] shadow-sm transition hover:scale-110 hover:bg-[#F6E8CA] sm:h-11 sm:w-11"
          >
            <ChevronLeft size={20} />
          </button>

          {/* Cards */}
          <div
            ref={sliderRef}
            className="flex min-w-0 snap-x snap-mandatory [scrollbar-width:none] gap-3 overflow-x-auto scroll-smooth py-2 sm:gap-4 [&::-webkit-scrollbar]:hidden"
          >
            {items.map((item) => {
              const Icon = item.icon

              return (
                <article
                  key={item.number}
                  className="group flex w-full min-w-full snap-start flex-col overflow-hidden rounded-xl border border-[#E9DFC9] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:w-[calc((100%-16px)/2)] sm:min-w-[calc((100%-16px)/2)] lg:w-[calc((100%-48px)/4)] lg:min-w-[calc((100%-48px)/4)]"
                >
                  {/* Image */}
                  <div className="relative h-40 shrink-0 overflow-hidden sm:h-36 lg:h-40">
                    <Image
                      src={`https://images.unsplash.com/${item.img}?auto=format&fit=crop&w=800&q=85`}
                      alt={item.sub}
                      fill
                      sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 25vw"
                      className="object-cover transition duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#14291E]/40 to-transparent" />

                    <span className="absolute top-3 left-3 rounded-full border border-white/40 bg-white/90 px-3 py-1 text-[9px] font-bold text-[#20543F] shadow-sm">
                      {item.sub}
                    </span>

                    <span className="absolute right-3 bottom-2 font-serif text-3xl font-bold text-white/80">
                      {item.number}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="flex flex-1 flex-col bg-[#FFFCF6] p-4">
                    <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-full bg-[#FFF0D3] text-[#A87528]">
                      <Icon size={18} strokeWidth={1.8} />
                    </div>

                    <h3 className="font-serif text-base leading-snug font-bold text-[#263B2D] md:text-lg">
                      {item.title}
                    </h3>

                    <p className="mt-2 min-h-[60px] text-[11px] leading-5 text-stone-500">
                      {item.desc}
                    </p>

                    <div className="mt-3 flex items-center gap-2 border-t border-[#E9DFC9] pt-3">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#C49A4A]" />
                      <span className="text-[9px] font-semibold text-[#A47736]">
                        {item.detail}
                      </span>
                    </div>

                    <Link
                      href="/contact"
                      className="mt-4 flex items-center justify-between border-t border-[#E9DFC9] pt-3 text-[10px] font-bold text-[#795522] transition hover:text-[#20543F]"
                    >
                      Explore Our Work
                      <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#D5B77E] transition group-hover:bg-[#A87528] group-hover:text-white">
                        <ArrowUpRight size={15} />
                      </span>
                    </Link>
                  </div>
                </article>
              )
            })}
          </div>

          <button
            type="button"
            onClick={() => scrollSlider("right")}
            aria-label="Next initiatives"
            className="z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#DCC9A8] bg-white text-[#795522] shadow-sm transition hover:scale-110 hover:bg-[#F6E8CA] sm:h-11 sm:w-11"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Donation Banner */}
        <div className="relative mt-5 flex min-h-[145px] items-center justify-center overflow-hidden rounded-2xl bg-[#243B2B] px-5 py-6 shadow-md md:mt-6 md:min-h-[155px]">
          <Image
            src="https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1800&q=85"
            alt="Supporting communities"
            fill
            sizes="100vw"
            className="object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#243B2B]/95 via-[#243B2B]/75 to-[#243B2B]/85" />

          <div className="relative z-10 flex w-full flex-col items-center justify-between gap-4 md:flex-row md:px-8">
            <div className="text-center text-white md:text-left">
              <div className="flex items-center justify-center gap-2 md:justify-start">
                <Heart size={16} className="text-[#FFD36B]" />
                <span className="text-[10px] font-semibold tracking-[0.18em] text-[#FFE7B4] uppercase">
                  Be the Reason for a Smile
                </span>
              </div>

              <h2 className="mt-1 font-serif text-xl font-bold md:text-3xl">
                Together, We Can Change Lives.
              </h2>

              <p className="mt-1 text-xs text-white/85">
                Every contribution creates a new possibility.
              </p>
            </div>

            <Link
              href="/donate"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#FFC247] px-7 py-3 text-sm font-bold text-[#26351F] shadow-[0_4px_18px_rgba(255,194,71,0.35)] transition hover:-translate-y-0.5 hover:bg-[#FFD36B] hover:shadow-lg"
            >
              Donate Now
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

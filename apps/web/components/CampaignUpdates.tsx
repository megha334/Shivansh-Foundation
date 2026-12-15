"use client"

import { useRef, useState, useEffect } from "react"
import { ArrowUpRight, ChevronLeft, ChevronRight, Sparkles } from "lucide-react"
import { motion } from "framer-motion"
import Link from "next/link"
import Reveal from "@/components/Reveal"

const initiatives = [
  {
    title: "गौ सेवा एवं गौ संरक्षण",
    subtitle: "Gau Seva",
    number: "01",
    desc: "गौवंश का संरक्षण, घायल गायों का उपचार और सुरक्षित आश्रय की व्यवस्था।",
    detail: "Care • Protection • Compassion",
    image:
      "https://images.unsplash.com/photo-1596293646302-da94cd4e4bac?w=1000&q=85",
    href: "/initiatives",
  },
  {
    title: "भोजन सेवा",
    subtitle: "Bhojan Seva",
    number: "02",
    desc: "जरूरतमंद परिवारों, बुजुर्गों और असहाय लोगों तक निःशुल्क भोजन पहुँचाना।",
    detail: "Food • Care • Humanity",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?w=1000&q=85",
    href: "/initiatives",
  },
  {
    title: "जल सेवा",
    subtitle: "Jal Seva",
    number: "03",
    desc: "स्वच्छ पेयजल, शीतल जल प्याऊ और जल संरक्षण के लिए निरंतर प्रयास।",
    detail: "Water • Life • Sustainability",
    image:
      "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=1000&q=85",
    href: "/initiatives",
  },
  {
    title: "स्वास्थ्य सेवा",
    subtitle: "Swasthya Seva",
    number: "04",
    desc: "निःशुल्क स्वास्थ्य शिविर, चिकित्सा सहायता और जरूरतमंदों का उपचार।",
    detail: "Health • Wellness • Support",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1000&q=85",
    href: "/initiatives",
  },
  {
    title: "वृद्ध जन सेवा",
    subtitle: "Vriddh Jan Seva",
    number: "05",
    desc: "वृद्धजनों के सम्मान, देखभाल और दैनिक आवश्यकताओं में सहयोग।",
    detail: "Respect • Dignity • Care",
    image:
      "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=1000&q=85",
    href: "/initiatives",
  },
  {
    title: "शिक्षा सेवा",
    subtitle: "Shiksha Seva",
    number: "06",
    desc: "जरूरतमंद बच्चों को शिक्षा, पुस्तकें और बेहतर भविष्य के अवसर।",
    detail: "Education • Learning • Future",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1000&q=85",
    href: "/initiatives",
  },
  {
    title: "आध्यात्मिक धर्म जागरण",
    subtitle: "Adhyatmik Dharm Jagran",
    number: "07",
    desc: "सत्संग, धार्मिक आयोजन, संस्कार और आध्यात्मिक जागरूकता का प्रसार।",
    detail: "Faith • Values • Spirituality",
    image:
      "https://images.unsplash.com/photo-1604608672516-3d4c8f4b7f4b?w=1000&q=85",
    href: "/initiatives",
  },
]

export default function CampaignUpdates() {
  const carouselRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const getCards = () => {
    return Array.from(
      carouselRef.current?.querySelectorAll<HTMLElement>("[data-card]") || []
    )
  }

  const getStep = () => {
    const container = carouselRef.current
    const card = getCards()[0]

    if (!container || !card) return 0

    const styles = window.getComputedStyle(container)
    const gap = parseFloat(styles.columnGap) || 0

    return card.getBoundingClientRect().width + gap
  }

  const updateActiveIndex = () => {
    const container = carouselRef.current
    const step = getStep()

    if (!container || !step) return

    const index = Math.round(container.scrollLeft / step)

    setActiveIndex(Math.min(index, initiatives.length - 1))
  }

  // Move carousel manually
  const moveCarousel = (direction: number) => {
    const container = carouselRef.current
    const step = getStep()

    if (!container || !step) return

    const maxScroll = container.scrollWidth - container.clientWidth
    const currentScroll = container.scrollLeft

    let nextScroll = currentScroll + step * direction

    // Loop back to the beginning or end
    if (direction > 0 && currentScroll >= maxScroll - 5) {
      nextScroll = 0
    } else if (direction < 0 && currentScroll <= 5) {
      nextScroll = maxScroll
    }

    container.scrollTo({
      left: nextScroll,
      behavior: "smooth",
    })
  }

  // Scroll to a particular card
  const scrollToCard = (index: number) => {
    const container = carouselRef.current
    const step = getStep()

    if (!container || !step) return

    const maxScroll = container.scrollWidth - container.clientWidth
    const targetScroll = Math.min(index * step, maxScroll)

    container.scrollTo({
      left: targetScroll,
      behavior: "smooth",
    })
  }

  // Automatic sliding every 3.5 seconds
  useEffect(() => {
    if (isPaused) return

    const interval = window.setInterval(() => {
      const container = carouselRef.current
      if (!container) return

      const step = getStep()
      if (!step) return

      const maxScroll = container.scrollWidth - container.clientWidth

      if (container.scrollLeft >= maxScroll - 5) {
        container.scrollTo({
          left: 0,
          behavior: "smooth",
        })
      } else {
        container.scrollBy({
          left: step,
          behavior: "smooth",
        })
      }
    }, 3500)

    return () => window.clearInterval(interval)
  }, [isPaused])

  return (
    <section className="relative w-full overflow-hidden bg-[#F5F4ED] py-10 md:py-14">
      {/* Decorative Background */}
      <div className="pointer-events-none absolute top-0 -right-32 h-80 w-80 rounded-full border border-[#B8893D]/10" />

      <div className="relative w-full px-4 sm:px-6 lg:px-10">
        {/* Section Heading */}
        <Reveal>
          <div className="mb-6 flex items-end justify-between gap-4 md:mb-8">
            <div>
              <p className="mb-2 flex items-center gap-2 text-[10px] font-bold tracking-[.2em] text-[#A77B36] uppercase">
                <Sparkles size={13} />
                Our Seven Commitments
              </p>

              <h2 className="font-serif text-2xl font-bold text-[#20543F] sm:text-3xl md:text-4xl">
                हमारी सेवा के सात संकल्प
              </h2>

              <p className="mt-2 max-w-xl text-xs leading-6 text-stone-600 md:text-sm">
                सेवा, संस्कार और समाज कल्याण के लिए हमारे सात प्रमुख प्रयास।
              </p>
            </div>

            <div className="hidden shrink-0 text-right sm:block">
              <span className="font-serif text-3xl font-bold text-[#B8893D]">
                07
              </span>
              <p className="text-[9px] font-semibold tracking-widest text-stone-500 uppercase">
                Initiatives
              </p>
            </div>
          </div>
        </Reveal>

        {/* Carousel */}
        <div
          className="grid grid-cols-[36px_minmax(0,1fr)_36px] items-center gap-2 sm:grid-cols-[44px_minmax(0,1fr)_44px] sm:gap-3"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node)) {
              setIsPaused(false)
            }
          }}
        >
          {/* Left Arrow */}
          <button
            type="button"
            onClick={() => moveCarousel(-1)}
            aria-label="Previous initiative"
            className="z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#20543F]/20 bg-white text-[#20543F] shadow-md transition-all duration-300 hover:scale-110 hover:bg-[#20543F] hover:text-white sm:h-11 sm:w-11"
          >
            <ChevronLeft size={21} />
          </button>

          {/* Carousel Cards */}
          <div
            ref={carouselRef}
            onScroll={updateActiveIndex}
            className="flex min-w-0 snap-x snap-mandatory [scrollbar-width:none] gap-3 overflow-x-auto scroll-smooth py-2 sm:gap-4 [&::-webkit-scrollbar]:hidden"
          >
            {initiatives.map((item, index) => (
              <motion.article
                key={item.number}
                data-card
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.06,
                }}
                whileHover={{ y: -5 }}
                className="group flex w-full min-w-full snap-start flex-col overflow-hidden rounded-xl border border-[#20543F]/10 bg-white shadow-[0_3px_15px_rgba(32,84,63,0.06)] transition-shadow duration-300 hover:shadow-[0_12px_30px_rgba(32,84,63,0.14)] sm:w-[calc((100%-16px)/2)] sm:min-w-[calc((100%-16px)/2)] lg:w-[calc((100%-48px)/4)] lg:min-w-[calc((100%-48px)/4)]"
              >
                {/* Image */}
                <div className="relative h-40 shrink-0 overflow-hidden sm:h-36 lg:h-40">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-110"
                    style={{
                      backgroundImage: `url("${item.image}")`,
                    }}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#14291E]/45 via-transparent to-black/5" />

                  <span className="absolute top-3 left-3 rounded-full border border-white/40 bg-white/90 px-3 py-1 text-[9px] font-bold text-[#20543F] shadow-sm backdrop-blur-sm">
                    {item.subtitle}
                  </span>

                  <span className="absolute right-3 bottom-3 font-serif text-3xl font-bold text-white/80">
                    {item.number}
                  </span>
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col p-4 sm:p-3 lg:p-4">
                  <h3 className="font-serif text-base leading-snug font-bold text-[#20543F] transition-colors duration-300 group-hover:text-[#A77B36] lg:text-lg">
                    {item.title}
                  </h3>

                  <p className="mt-2 min-h-[60px] text-[11px] leading-5 text-stone-500">
                    {item.desc}
                  </p>

                  <div className="mt-3 flex items-center gap-2 border-t border-[#20543F]/10 pt-3">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#B8893D]" />
                    <span className="text-[9px] font-semibold tracking-wide text-[#8A795C]">
                      {item.detail}
                    </span>
                  </div>

                  <Link
                    href={item.href}
                    className="mt-4 inline-flex items-center justify-between border-t border-[#20543F]/10 pt-3 text-[10px] font-bold text-[#20543F] transition-colors hover:text-[#B8893D]"
                  >
                    Explore Our Work
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F5F4ED] transition-all duration-300 group-hover:bg-[#FFC247]">
                      <ArrowUpRight
                        size={14}
                        className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </span>
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={() => moveCarousel(1)}
            aria-label="Next initiative"
            className="z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#FFC247] text-[#263B2D] shadow-md transition-all duration-300 hover:scale-110 hover:bg-[#FFD36B] sm:h-11 sm:w-11"
          >
            <ChevronRight size={21} />
          </button>
        </div>

        {/* Pagination */}
        <div className="mt-5 flex items-center justify-center gap-2">
          {initiatives.map((item, index) => (
            <button
              key={item.number}
              type="button"
              onClick={() => scrollToCard(index)}
              aria-label={`View ${item.subtitle}`}
              aria-current={activeIndex === index ? "true" : undefined}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                activeIndex === index
                  ? "w-7 bg-[#B8893D]"
                  : "w-1.5 bg-[#C7D0C4] hover:bg-[#20543F]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

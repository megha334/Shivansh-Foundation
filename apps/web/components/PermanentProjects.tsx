"use client"

import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  ArrowUpRight,
  Ambulance,
  GraduationCap,
  Home,
  Utensils,
  HeartPulse,
  Heart,
  Sparkles,
} from "lucide-react"

const projects = [
  {
    title: "Shivansh Gaushala & Gau Seva Dham Hospital",
    tag: "Our Flagship Project",
    desc: "A sanctuary dedicated to protecting and caring for abandoned and injured cattle, with a veterinary hospital, recovery sheds and round-the-clock care.",
    img: "photo-1546445317-29f4545e9d53",
    icon: Heart,
    reverse: false,
  },
  {
    title: "24/7 Animal Rescue Ambulance",
    tag: "Emergency Animal Care",
    desc: "Our rescue team responds to distressed and injured animals, bringing emergency assistance and veterinary care closer to every life.",
    img: "photo-1516467508483-a7212febe31a",
    icon: Ambulance,
    reverse: true,
  },
]

const small = [
  {
    title: "Gaushala & Cow Shelter",
    desc: "Cattle shelter, green fodder, fodder banks and compassionate care.",
    icon: Home,
  },
  {
    title: "Mata Singharni Devi Rasoi",
    desc: "Daily community kitchen serving fresh and nutritious meals.",
    icon: Utensils,
  },
  {
    title: "Educational Support Centre",
    desc: "After-school classes, books and learning resources for children.",
    icon: GraduationCap,
  },
  {
    title: "Healthcare & Welfare Camps",
    desc: "Health check-ups, rural medical care and medicine distribution.",
    icon: HeartPulse,
  },
]

export default function PermanentProjects() {
  return (
    <section
      id="projects"
      className="overflow-hidden bg-[#FCF8F0] py-8 md:py-11"
    >
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        {/* Section Heading */}
        <div className="mb-7 text-center">
          <div className="mb-2 inline-flex items-center gap-2">
            <span className="h-px w-8 bg-[#C49A4A]" />
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C49A4A] bg-[#FFF8E9] px-4 py-1.5 text-[11px] font-semibold tracking-wide text-[#95651F] uppercase">
              <Sparkles size={14} />
              Permanent Projects
            </span>
            <span className="h-px w-8 bg-[#C49A4A]" />
          </div>

          <h1 className="font-serif text-2xl font-bold text-[#24392C] md:text-4xl">
            Dedicated Centers of Lasting Impact
          </h1>

          <div className="mx-auto mt-2 h-1 w-16 rounded-full bg-[#C49A4A]" />

          <p className="mx-auto mt-2 max-w-xl text-xs leading-5 text-stone-600 md:text-sm">
            Building permanent spaces of care, support and opportunity for
            animals and communities.
          </p>
        </div>

        {/* Featured Projects */}
        <div className="space-y-4 md:space-y-5">
          {projects.map((project) => {
            const Icon = project.icon

            return (
              <article
                key={project.title}
                className={`group grid overflow-hidden rounded-2xl border border-[#E9DFC9] bg-white shadow-[0_6px_22px_rgba(80,60,30,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(80,60,30,0.14)] md:grid-cols-2 ${
                  project.reverse ? "md:[&>div:first-child]:order-2" : ""
                }`}
              >
                {/* Project Image */}
                <div className="relative min-h-[220px] overflow-hidden md:min-h-[290px]">
                  <Image
                    src={`https://images.unsplash.com/${project.img}?auto=format&fit=crop&w=1100&q=85`}
                    alt={project.title}
                    fill
                    sizes="(max-width: 767px) 100vw, 50vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#14291D]/45 via-transparent to-transparent" />

                  <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full border border-white/40 bg-[#203B2A]/80 px-3 py-1.5 text-[10px] font-semibold tracking-wider text-white uppercase backdrop-blur-sm">
                    <Icon size={14} />
                    {project.tag}
                  </div>
                </div>

                {/* Project Content */}
                <div className="flex flex-col justify-center bg-[#FFFCF6] px-5 py-6 md:px-9 md:py-7">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full border border-[#E7D5B4] bg-[#FFF1D8] text-[#A87528]">
                    <Icon size={20} />
                  </div>

                  <p className="mb-2 text-[10px] font-bold tracking-[0.17em] text-[#A47736] uppercase">
                    {project.tag}
                  </p>

                  <h2 className="max-w-lg font-serif text-xl leading-snug font-bold text-[#263B2D] md:text-2xl">
                    {project.title}
                  </h2>

                  <p className="mt-3 max-w-lg text-xs leading-6 text-stone-600 md:text-sm">
                    {project.desc}
                  </p>

                  <Link
                    href="/contact"
                    className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-[#263F2D] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#A87528]"
                  >
                    Explore Project
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </article>
            )
          })}
        </div>

        {/* Supporting Projects Heading */}
        <div className="mt-8 mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="mb-1 text-[10px] font-bold tracking-[0.18em] text-[#A47736] uppercase">
              More Ways to Serve
            </p>
            <h2 className="font-serif text-xl font-bold text-[#263B2D] md:text-2xl">
              Our Community Projects
            </h2>
          </div>

          <p className="max-w-sm text-xs leading-5 text-stone-500">
            Small steps, meaningful action and lasting change.
          </p>
        </div>

        {/* Supporting Project Cards */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {small.map((project) => {
            const Icon = project.icon

            return (
              <Link
                key={project.title}
                href="/contact"
                className="group relative overflow-hidden rounded-xl border border-[#E9DFC9] bg-[#FFFCF6] p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#C49A4A] hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F8EBD2] text-[#A87528] transition group-hover:bg-[#A87528] group-hover:text-white">
                    <Icon size={19} />
                  </div>

                  <ArrowUpRight
                    size={17}
                    className="text-stone-400 transition group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#A87528]"
                  />
                </div>

                <h3 className="mt-3 font-serif text-base font-bold text-[#263B2D]">
                  {project.title}
                </h3>

                <p className="mt-1.5 text-[11px] leading-5 text-stone-500">
                  {project.desc}
                </p>

                <div className="mt-3 flex items-center gap-1 text-[10px] font-bold text-[#95651F]">
                  Explore Project
                  <ArrowRight size={12} />
                </div>
              </Link>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-2xl bg-[#243B2B] px-5 py-5 text-center shadow-md md:flex-row md:px-8 md:text-left">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.18em] text-[#FFE0A0] uppercase">
              Be a Part of the Change
            </p>

            <h2 className="mt-1 font-serif text-xl font-bold text-white md:text-2xl">
              Help Us Build a Better Tomorrow.
            </h2>

            <p className="mt-1 text-xs text-white/75">
              Your support helps us continue our work on the ground.
            </p>
          </div>

          <Link
            href="/donate"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#FFC247] px-6 py-3 text-xs font-bold text-[#26351F] shadow-[0_4px_18px_rgba(255,194,71,0.3)] transition hover:-translate-y-0.5 hover:bg-[#FFD36B] hover:shadow-lg"
          >
            Support Our Projects
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}

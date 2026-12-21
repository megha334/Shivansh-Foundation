import Image from "next/image"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

export default function FounderSection() {
  return (
    <section className="section">
      <div className="container grid items-center gap-10 md:grid-cols-[.72fr_1.28fr]">
        <div className="relative mx-auto w-full max-w-[390px] overflow-hidden rounded-lg">
          <Image
            src="/IPSingh.jpg"
            alt="Foundation leadership portrait placeholder"
            width={700}
            height={900}
            className="h-[430px] w-full object-cover"
          />
        </div>
        <div>
          <p className="eyebrow mb-3">Founder & leadership</p>
          <h2 className="section-heading">Shri Indresh Pratap Singh</h2>
          <p className="text-forest mt-2 text-xs font-semibold">
            Founder & President — Shivansh Foundation, Agra
          </p>
          <blockquote className="border-gold mt-7 border-l-2 pl-5 font-serif text-xl leading-relaxed text-stone-700 italic">
            “When we protect the voiceless and feed the hungry with respect, we
            rebuild the moral foundation of our society.”
          </blockquote>
          <p className="muted mt-6 text-sm">
            A lifelong philanthropist and grassroots social worker, Shri Indresh
            Pratap Singh established Shivansh Foundation at Shabari Singharni
            Seva Ashram in Anguthi, Agra. Inspired by the values of Mata
            Singharni Devi Ji and patron Shri Radheshyam Bhagat Ji, his
            leadership unites traditional Gau Seva with organized veterinary
            healthcare, community kitchens, and rural empowerment.
          </p>
          <Link
            href="/contact"
            className="text-forest mt-6 inline-flex items-center gap-2 text-xs font-bold"
          >
            Connect with Leadership <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  )
}

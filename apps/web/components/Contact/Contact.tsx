"use client"

import { useState, type FormEvent } from "react"
import Image from "next/image"
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  HandHeart,
  Mail,
  MapPin,
  Phone,
  Send,
  X,
} from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"

const contactDetails = [
  {
    icon: MapPin,
    title: "Visit Our Ashram",
    value:
      "Shabari Singhari Sevashram, Village - Angoothi, Near R.B.S. College, Bichpuri, Uttar Pradesh 283105",
    link: "https://www.google.com/maps/search/?api=1&query=Shabari+Singhari+Sevashram+Village+Angoothi+Bichpuri+Uttar+Pradesh+283105",
    action: "Get Directions",
    external: true,
  },
  {
    icon: Phone,
    title: "Call Us",
    value: "+91 790 65 02 404",
    link: "tel:+917906502404",
    action: "Call Now",
  },
  {
    icon: Mail,
    title: "Email Us",
    value: "info@shivanshfoundation.org",
    link: "mailto:info@shivanshfoundation.org",
    action: "Email Us",
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" as const },
  },
}

const inputClass =
  "w-full rounded-lg border border-[#173D32]/10 bg-[#F7F3E9] px-3.5 py-3 text-[13px] text-[#26352B] outline-none placeholder:text-[#92928A] transition duration-300 focus:border-[#C69B4D] focus:bg-white focus:ring-2 focus:ring-[#C69B4D]/15"

const mapUrl =
  "https://www.google.com/maps/search/?api=1&query=Shabari+Singhari+Sevashram+Village+Angoothi+Bichpuri+Uttar+Pradesh+283105"

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })

  const [submitted, setSubmitted] = useState(false)
  const [showVolunteer, setShowVolunteer] = useState(false)

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const subject = encodeURIComponent(
      form.subject || "Website Contact Enquiry"
    )

    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\n\nMessage:\n${form.message}`
    )

    window.location.href = `mailto:info@shivanshfoundation.org?subject=${subject}&body=${body}`
    setSubmitted(true)
  }

  return (
    <main className="relative overflow-hidden bg-[#F8F5EC] text-[#26352B]">
      {/* Decorative background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-40 -left-40 h-80 w-80 rounded-full bg-[#D5AD62]/10 blur-[100px]" />
        <div className="absolute top-[45%] -right-40 h-96 w-96 rounded-full bg-[#173D32]/[0.04] blur-[120px]" />
      </div>

      {/* CONTACT HEADER */}
      <section className="relative px-5 pt-10 pb-7 md:pt-12">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mx-auto max-w-7xl text-center"
        >
          <div className="mb-2 flex items-center justify-center gap-3">
            <span className="h-px w-9 bg-[#C69B4D]" />
            <p className="text-[10px] font-bold tracking-[0.25em] text-[#A77C32] uppercase">
              Contact Us
            </p>
            <span className="h-px w-9 bg-[#C69B4D]" />
          </div>

          <h3 className="font-serif text-2xl font-semibold text-[#173D32] md:text-5xl">
            Let&apos;s Start a Conversation
          </h3>

          <div className="mt-4 flex items-center justify-center gap-2 text-[#B28B45]">
            <span className="h-px w-7 bg-[#D5AD62]" />
            <HandHeart size={20} />
            <span className="h-px w-7 bg-[#D5AD62]" />
          </div>
        </motion.div>

        {/* CONTACT CARDS */}
        <div className="mx-auto mt-5 grid max-w-6xl gap-3 md:grid-cols-3">
          {contactDetails.map((item, index) => {
            const Icon = item.icon

            return (
              <motion.a
                key={item.title}
                href={item.link}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noreferrer" : undefined}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: index * 0.12 }}
                whileHover={{ y: -5 }}
                className="group flex min-h-[112px] items-center gap-3 rounded-2xl border border-[#173D32]/[0.07] bg-white/90 p-4 shadow-[0_5px_20px_rgba(34,48,36,0.06)] transition-shadow hover:shadow-[0_12px_30px_rgba(34,48,36,0.12)] md:p-5"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#173D32] text-[#E8C77F] transition duration-300 group-hover:rotate-[-8deg] group-hover:bg-[#C69B4D] group-hover:text-white">
                  <Icon size={21} />
                </div>

                <div className="min-w-0 flex-1">
                  <h2 className="font-serif text-lg font-semibold text-[#173D32]">
                    {item.title}
                  </h2>

                  <p className="mt-1 text-[11px] leading-[1.55] break-words text-[#6D716B]">
                    {item.value}
                  </p>

                  <span className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-[#A77C32]">
                    {item.action}
                    <ArrowRight
                      size={13}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </motion.a>
            )
          })}
        </div>
      </section>

      {/* IMAGE + CONTACT FORM */}
      <section
        id="contact-form"
        className="relative px-5 pt-3 pb-12 md:px-8 md:pb-16"
      >
        <div className="mx-auto grid max-w-[1450px] items-stretch gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          {/* LEFT IMAGE PANEL */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="group relative min-h-[390px] overflow-hidden rounded-[22px] shadow-[0_12px_35px_rgba(34,48,36,0.12)] md:min-h-[490px]"
          >
            <Image
              src="/contact.png"
              alt="Shivansh Foundation social service and community support"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover object-center transition-transform duration-[1200ms] group-hover:scale-[1.045]"
            />

            {/* Image overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#092D22]/90 via-[#092D22]/15 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#092D22]/20 to-transparent" />

            {/* Decorative border */}
            <div className="pointer-events-none absolute inset-3 rounded-[16px] border border-white/30" />

            {/* Image content */}
            <div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-9">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.35, duration: 0.6 }}
              >
                <div className="mb-3 flex items-center gap-2">
                  <span className="h-px w-7 bg-[#E4C16F]" />
                  <p className="text-[10px] font-bold tracking-[0.24em] text-[#F0D18B] uppercase">
                    Shivansh Foundation
                  </p>
                </div>

                <h2 className="max-w-lg font-serif text-3xl leading-tight font-semibold md:text-5xl">
                  Together, We Make
                  <span className="block text-[#E9C477] italic">
                    a Difference.
                  </span>
                </h2>

                <p className="mt-3 max-w-md text-xs leading-6 text-white/85 md:text-sm">
                  Every act of kindness brings hope, care and a better tomorrow
                  to those who need it.
                </p>

                <div className="mt-5 flex items-center gap-2 text-[11px] font-semibold text-[#F0D18B]">
                  <HandHeart size={17} />
                  सेवा • समर्पण • संवेदना
                </div>
              </motion.div>
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 12 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="absolute top-5 right-5 hidden items-center gap-2 rounded-xl border border-white/50 bg-white/90 px-4 py-3 text-[#173D32] shadow-lg sm:flex"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#D5AD62]/20 text-[#A77C32]">
                <HandHeart size={19} />
              </span>
              <span>
                <span className="block font-serif text-sm font-bold">
                  Join Our Mission
                </span>
                <span className="block text-[10px] text-[#777]">
                  Be a reason for hope.
                </span>
              </span>
            </motion.div>
          </motion.div>

          {/* RIGHT FORM PANEL */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative rounded-[22px] border border-[#173D32]/[0.07] bg-white p-5 shadow-[0_12px_35px_rgba(34,48,36,0.09)] md:p-7 lg:p-8"
          >
            <div className="mb-5">
              <div className="mb-2 flex items-center gap-2">
                <span className="h-px w-6 bg-[#C69B4D]" />
                <p className="text-[10px] font-bold tracking-[0.22em] text-[#A77C32] uppercase">
                  Write To Us
                </p>
              </div>

              <div className="flex items-center justify-between gap-3">
                <h2 className="font-serif text-2xl font-semibold text-[#173D32] md:text-3xl">
                  Send a Message
                </h2>
                <HandHeart size={27} className="shrink-0 text-[#B28B45]" />
              </div>

              <p className="mt-1 text-xs text-[#77786F]">
                Fill in the details below.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-[11px] font-semibold text-[#26352B]"
                  >
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    required
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Enter your name"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-[11px] font-semibold text-[#26352B]"
                  >
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    required
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="mb-1.5 block text-[11px] font-semibold text-[#26352B]"
                  >
                    Phone Number
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    placeholder="+91 XXXXX XXXXX"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block text-[11px] font-semibold text-[#26352B]"
                  >
                    Subject *
                  </label>
                  <select
                    id="contact-subject"
                    required
                    value={form.subject}
                    onChange={(e) =>
                      setForm({ ...form, subject: e.target.value })
                    }
                    className={`${inputClass} appearance-none`}
                  >
                    <option value="" disabled>
                      Select a subject
                    </option>
                    <option value="General Enquiry">General Enquiry</option>
                    <option value="Donation Support">Donation Support</option>
                    <option value="Volunteer Enquiry">Volunteer Enquiry</option>
                    <option value="Gau Seva">Gau Seva</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-[11px] font-semibold text-[#26352B]"
                >
                  Your Message *
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  placeholder="Write your message..."
                  className={`${inputClass} min-h-[115px] resize-none`}
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#173D32] px-5 py-3.5 text-xs font-bold text-white shadow-md shadow-[#173D32]/15 transition-colors hover:bg-[#245744]"
              >
                <Send size={15} className="text-[#E9C477]" />
                Send Message
                <ArrowRight size={15} />
              </motion.button>

              <AnimatePresence>
                {submitted && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="flex items-start gap-2 text-[11px] leading-5 text-[#8A6A2F]"
                  >
                    <CheckCircle2 size={15} className="mt-0.5 shrink-0" />
                    Your email application has opened. Please send the email to
                    complete your enquiry.
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
        </div>
      </section>

      {/* LOCATION */}
      <motion.section
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative px-5 pb-12 md:px-8 md:pb-16"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 text-[10px] font-bold tracking-[0.22em] text-[#A77C32] uppercase">
                Find Us
              </p>
              <h2 className="font-serif text-2xl font-semibold text-[#173D32] md:text-3xl">
                Visit Our Ashram
              </h2>
              <p className="mt-1 text-xs text-[#77786F]">
                Angoothi, Bichpuri, Uttar Pradesh 283105
              </p>
            </div>

            <a
              href={mapUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-[#C69B4D]/60 px-4 py-2.5 text-[11px] font-semibold text-[#98712F] transition hover:bg-[#D5AD62] hover:text-[#173D32]"
            >
              Get Directions
              <ArrowUpRight size={14} />
            </a>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#173D32]/10 bg-white p-1.5 shadow-md">
            <iframe
              title="Shabari Singhari Sevashram Location"
              src="https://maps.google.com/maps?q=Shabari%20Singhari%20Sevashram%20Village%20Angoothi%20Bichpuri%20Uttar%20Pradesh%20283105&t=&z=14&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="280"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block w-full rounded-xl"
            />
          </div>
        </div>
      </motion.section>

      {/* VOLUNTEER CTA */}
      <section className="border-t border-[#173D32]/10 bg-[#EFE9D9]/65 px-5 py-7 md:px-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="text-center sm:text-left">
            <p className="text-[10px] font-bold tracking-[0.2em] text-[#A77C32] uppercase">
              Be The Change
            </p>
            <h2 className="mt-1 font-serif text-xl font-semibold text-[#173D32] md:text-2xl">
              बदलाव का हिस्सा बनें।
            </h2>
            <p className="mt-1 text-xs text-[#73736B]">
              Your time and kindness can make a difference.
            </p>
          </div>

          <motion.button
            type="button"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setShowVolunteer(true)}
            className="inline-flex items-center gap-2 rounded-full bg-[#173D32] px-6 py-3 text-xs font-bold text-white transition hover:bg-[#245744]"
          >
            <HandHeart size={15} className="text-[#E9C477]" />
            Become a Volunteer
            <ArrowRight size={14} />
          </motion.button>
        </div>
      </section>

      {/* VOLUNTEER POPUP */}
      <AnimatePresence>
        {showVolunteer && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#10251D]/65 px-4 py-6 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowVolunteer(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="volunteer-title"
              initial={{ opacity: 0, y: 25, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-sm rounded-2xl border border-[#D5AD62]/30 bg-[#F8F5EC] p-7 text-center shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close popup"
                onClick={() => setShowVolunteer(false)}
                className="absolute top-4 right-4 rounded-full p-2 text-[#73736B] transition hover:bg-black/5 hover:text-[#173D32]"
              >
                <X size={18} />
              </button>

              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#D5AD62]/20 text-[#98712F]">
                <HandHeart size={26} />
              </div>

              <h3
                id="volunteer-title"
                className="mt-4 font-serif text-2xl font-semibold text-[#173D32]"
              >
                Join Our Mission
              </h3>

              <p className="mx-auto mt-2 max-w-xs text-xs leading-6 text-[#73736B]">
                Your time, care and kindness can help us make a meaningful
                difference. Connect with us to become a volunteer.
              </p>

              <a
                href="mailto:info@shivanshfoundation.org?subject=Volunteer%20Enquiry"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#173D32] px-6 py-3 text-xs font-bold text-white transition hover:bg-[#245744]"
              >
                Contact Us
                <ArrowRight size={14} className="text-[#E9C477]" />
              </a>

              <button
                type="button"
                onClick={() => setShowVolunteer(false)}
                className="mt-3 block w-full text-[11px] text-[#85857C] transition hover:text-[#173D32]"
              >
                Maybe Later
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}

import Link from "next/link";
import Image from "next/image";
import { Heart, Mail, MapPin, Phone } from "lucide-react";

type NavigationLink = readonly [label: string, href: string];

const quick: readonly NavigationLink[] = [
  ["Home", "/"],
  ["About Us", "/about"],
  ["Our Initiatives", "/initiatives"],
  ["Our Projects", "/projects"],
  ["Gallery", "/gallery"],
  ["Contact", "/contact"]
];
const initiatives = ["Gau Seva & Cow Shelter","Veterinary Care & Rescue","Ann Seva Community Kitchen","Education & Child Welfare","Healthcare & Medical Camps","Environment & Plantation"];

export default function Footer() {
  return <footer className="bg-[#194b37] py-14 text-white">
    <div className="container">
      <div className="grid gap-10 md:grid-cols-[1.3fr_.8fr_1.2fr_1fr]">
        <div><div className="flex items-center gap-3"><span className="relative grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-full border border-gold/50 bg-white"><Image src="/logo.png" alt="Shivansh Foundation logo" fill sizes="48px" className="object-contain p-0.5"/></span><span className="font-serif text-lg font-bold">Shivansh Foundation</span></div><p className="mt-5 max-w-xs text-xs leading-6 text-white/70">An Indian non-profit social welfare foundation dedicated to Gau Seva, animal rescue, community kitchens, education, healthcare, and environmental stewardship.</p><Link href="/donate" className="btn btn-gold mt-5"><Heart size={13}/> Donate Now</Link></div>
        <div><h3 className="mb-5 text-xs font-bold">Quick Links</h3><ul className="space-y-3">{quick.map(([label, href])=><li key={label}><Link href={href} className="text-[11px] text-white/70 hover:text-gold">{label}</Link></li>)}</ul></div>
        <div><h3 className="mb-5 text-xs font-bold">Our Initiatives</h3><ul className="space-y-3">{initiatives.map(x=><li key={x} className="text-[11px] text-white/70">{x}</li>)}</ul></div>
        <div><h3 className="mb-5 text-xs font-bold">Contact Us</h3><ul className="space-y-4 text-[11px] leading-5 text-white/75"><li className="flex gap-2"><MapPin size={15} className="shrink-0 text-gold"/>Shabari Singharni Seva Ashram, Village Anguthi, Near R.B.S. College, Bichpuri, Agra, Uttar Pradesh</li><li className="flex gap-2"><Phone size={14} className="shrink-0 text-gold"/>+91 790 850 04 044</li><li className="flex gap-2"><Mail size={14} className="shrink-0 text-gold"/>info@shivanshfoundation.org</li></ul></div>
      </div>
      <div className="mt-12 flex flex-col justify-between gap-3 border-t border-white/15 pt-6 text-[10px] text-white/55 md:flex-row"><p>© 2026 Shivansh Foundation. All rights reserved.</p><div className="flex gap-5"><a href="#">Facebook</a><a href="#">YouTube</a><a href="#">Instagram</a></div></div>
    </div>
  </footer>;
}

"use client";

import { useState } from "react";
import { HeartHandshake, IndianRupee, ShieldCheck } from "lucide-react";

const causes = ["Feed a Cow", "Support Animal Treatment", "Sponsor a Meal", "Support a Child's Education", "Medical Assistance", "General Foundation Seva"];
const amounts = [500, 1100, 2500, 5100, 11000, 21000];

export default function DonationSection() {
  const [cause, setCause] = useState(causes[0]);
  const [amount, setAmount] = useState(1100);
  const [custom, setCustom] = useState("");
  const finalAmount = custom.trim() ? Number(custom) : amount;
  return <section id="donate" className="section section-soft">
    <div className="container grid items-center gap-10 lg:grid-cols-[.9fr_1.1fr]">
      <div><p className="eyebrow mb-3">Support our cause</p><h2 className="section-heading">आपका छोटा सा सहयोग,<br/>किसी के जीवन में बड़ा बदलाव।</h2><p className="muted mt-5 text-sm">Choose a specific seva below. Every contribution directly funds fodder, veterinary medicine, meals, or learning materials on the ground.</p>
        <div className="mt-7 grid grid-cols-2 gap-3">
          {causes.map((c) => <button key={c} onClick={() => setCause(c)} className={`rounded-md border p-4 text-left text-xs font-semibold transition ${cause===c ? "border-forest bg-[#e2f1e5] text-forest" : "border-stone-200 bg-white text-stone-700 hover:border-forest/40"}`}>{c}</button>)}
        </div>
      </div>
      <div className="rounded-xl border border-stone-200 bg-white p-6 shadow-soft md:p-8">
        <div className="flex items-center justify-between"><div><p className="text-[10px] font-bold uppercase tracking-widest text-stone-400">Selected seva</p><h3 className="mt-1 font-serif text-xl text-forest">{cause}</h3></div><HeartHandshake className="text-forest" size={25}/></div>
        <p className="mb-3 mt-7 text-[10px] font-bold uppercase tracking-widest text-stone-500">Select contribution amount</p>
        <div className="grid grid-cols-3 gap-2">
          {amounts.map((a) => <button key={a} onClick={() => {setAmount(a);setCustom("");}} className={`rounded-md border p-3 text-sm font-bold ${amount===a && !custom ? "border-forest bg-[#e5f3e8] text-forest" : "border-stone-200 text-stone-700 hover:border-forest/50"}`}>₹{a.toLocaleString("en-IN")}</button>)}
        </div>
        <label className="mt-5 block text-[10px] font-bold uppercase tracking-widest text-stone-500">Or enter custom amount (INR ₹)</label>
        <div className="mt-2 flex items-center rounded-md border border-stone-200 px-3"><IndianRupee size={16} className="text-stone-400"/><input value={custom} onChange={(e)=>setCustom(e.target.value.replace(/[^0-9]/g,""))} placeholder="e.g. 2100" inputMode="numeric" className="w-full border-0 px-2 py-3 text-sm outline-none"/></div>
        <button onClick={()=>alert(`Donation selection: ${cause} — ₹${Number.isFinite(finalAmount)?finalAmount.toLocaleString("en-IN"):"0"}. Connect a verified payment gateway to accept donations.`)} className="btn btn-primary mt-5 w-full py-4">Donate Now — ₹{(Number.isFinite(finalAmount)?finalAmount:0).toLocaleString("en-IN")} <HeartHandshake size={15}/></button>
        <p className="mt-4 flex items-center gap-2 text-[10px] leading-5 text-stone-400"><ShieldCheck size={14}/> Secure donation checkout can be connected after payment gateway setup.</p>
      </div>
    </div>
  </section>;
}

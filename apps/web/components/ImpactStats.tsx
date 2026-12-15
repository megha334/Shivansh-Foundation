"use client";

import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 3240, suffix: "+", label: "Cows Protected", note: "Lifelong care & nutrition" },
  { value: 14850, suffix: "+", label: "Animals Treated", note: "Emergency & routine care" },
  { value: 185000, suffix: "+", label: "Meals Distributed", note: "Food for families in need" },
  { value: 9400, suffix: "+", label: "Families Supported", note: "Medical aid & education" },
  { value: 1280, suffix: "+", label: "Volunteers Engaged", note: "Active community seva" }
];

export default function ImpactStats() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver((entries) => {
      const entry = entries[0];
      if (entry?.isIntersecting) setVisible(true);
    }, { threshold: .25 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <section ref={ref} className="bg-[#f0eddf] py-9">
    <div className="container grid grid-cols-2 gap-7 md:grid-cols-5 md:gap-4">
      {stats.map((s, i) => <div key={s.label} className="text-center">
        <div className="font-serif text-3xl font-bold text-forest md:text-[34px]">{visible ? s.value.toLocaleString("en-IN") : "0"}{s.suffix}</div>
        <div className="mt-1 text-[11px] font-bold text-stone-700">{s.label}</div>
        <div className="mt-1 text-[9px] text-stone-500">{s.note}</div>
      </div>)}
    </div>
  </section>;
}

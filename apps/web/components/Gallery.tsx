import Image from "next/image";

const photos = [
  ["photo-1516467508483-a7212febe31a","Gaushala care",true],
  ["photo-1546445317-29f4545e9d53","Veterinary support",false],
  ["photo-1593113598332-cd288d649433","Community kitchen",false],
  ["photo-1509062522246-3755977927d7","Education support",false],
  ["photo-1472396961693-142e6e269027","Plantation drive",false]
] as const;

export default function Gallery() {
  return <section id="gallery" className="section section-soft">
    <div className="container">
      <div className="mb-8 flex flex-col justify-between gap-3 md:flex-row md:items-end"><div><p className="eyebrow mb-3">Field gallery</p><h2 className="section-heading">Moments of Seva in Action</h2></div><p className="max-w-[300px] text-xs leading-6 text-stone-500">Daily moments from our Gaushala, veterinary rescue drives, community kitchens, and rural outreach.</p></div>
      <div className="grid h-auto grid-cols-2 gap-3 md:h-[430px] md:grid-cols-4 md:grid-rows-2">
        {photos.map(([id,label,large],i)=><div key={id} className={`group relative min-h-[160px] overflow-hidden rounded-lg ${large?"md:col-span-2 md:row-span-2":""}`}>
          <Image src={`https://images.unsplash.com/${id}?auto=format&fit=crop&w=1000&q=85`} alt={label} fill sizes="(max-width: 767px) 50vw, 25vw" className="object-cover transition duration-700 group-hover:scale-105"/>
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent opacity-70"/><p className="absolute bottom-4 left-4 text-xs font-bold text-white">{label}</p>
        </div>)}
      </div>
    </div>
  </section>;
}

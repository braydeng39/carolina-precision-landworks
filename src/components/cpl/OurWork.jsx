import React from "react";
import { Image } from "@/components/ui/image";
import { Camera } from "lucide-react";

// Add your real job photos here.
// Upload a photo to the app, copy its image URL, and paste it into the `src` field below.
// Leave `src` empty and a placeholder will show instead.
const photos = [
  { label: "Patio", src: "", alt: "Paver patio project" },
  { label: "Retaining Wall", src: "", alt: "Retaining wall project" },
  { label: "Walkway", src: "", alt: "Walkway project" },
  { label: "Landscaping", src: "", alt: "Landscaping project" },
  { label: "Drainage", src: "", alt: "Drainage project" },
  { label: "Grading", src: "", alt: "Grading project" },
];

export default function OurWork() {
  return (
    <section id="our-work" className="relative bg-[#111311] py-24 md:py-32 border-t border-white/10">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-12 gap-4 mb-12 md:mb-16">
          <div className="col-span-12 md:col-span-6">
            <div className="cpl-eyebrow text-[#D96C4B] mb-4">Our Work</div>
            <h2 className="cpl-display text-4xl md:text-6xl font-bold text-[#F2F2F2] leading-[0.95]">
              Real jobs,
              <br />
              real results.
            </h2>
          </div>
          <div className="col-span-12 md:col-span-5 md:col-start-8 flex items-end">
            <p className="text-[#A3A8A3] text-lg leading-relaxed">
              Photos from recent Carolina Precision Landworks projects across
              Concord, Charlotte and surrounding counties.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {photos.map((p) => (
            <div
              key={p.label}
              className="relative aspect-[4/3] overflow-hidden border border-white/10 bg-[#1a1d1a]"
            >
              {p.src ? (
                <Image
                  src={p.src}
                  alt={p.alt}
                  className="w-full h-full object-cover"
                  fittingType="fill"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-3 border border-dashed border-white/20 m-2 text-center px-4">
                  <Camera className="w-6 h-6 text-[#D96C4B]" />
                  <div className="cpl-display text-[11px] text-[#A3A8A3] tracking-wider">
                    {p.label}
                  </div>
                  <div className="text-[#A3A8A3]/60 text-[11px]">Photo coming soon</div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
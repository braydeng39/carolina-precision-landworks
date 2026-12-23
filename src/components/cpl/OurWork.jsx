import React from "react";
import { Image } from "@/components/ui/image";

// Add your real job photos here.
// Upload each photo to the app, copy its image URL, and paste it below.
// The whole Our Work section stays hidden until at least one photo is added.
const photos = [
  // "https://media.base44.com/images/public/.../photo-1.jpg",
  // "https://media.base44.com/images/public/.../photo-2.jpg",
];

export default function OurWork() {
  if (photos.length === 0) return null;

  return (
    <section id="our-work" className="relative bg-[#111311] py-24 md:py-32 border-t border-white/10">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="mb-12 md:mb-16">
          <div className="cpl-eyebrow text-[#D96C4B] mb-4">Gallery</div>
          <h2 className="cpl-display text-4xl md:text-6xl font-bold text-[#F2F2F2] leading-[0.95]">
            Our Work
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {photos.map((src, i) => (
            <div
              key={src}
              className="relative aspect-[4/3] overflow-hidden border border-white/10 bg-[#1a1d1a]"
            >
              <Image
                src={src}
                alt={`Carolina Precision Landworks project photo ${i + 1}`}
                className="w-full h-full object-cover"
                fittingType="fill"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
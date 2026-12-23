import React from "react";
import { Image } from "@/components/ui/image";

// Job photos. `sideways: true` rotates a portrait-stored shot 90° counter-clockwise
// so it displays upright inside the landscape frame. Section hides if empty.
const photos = [
  { src: "https://base44.app/api/apps/6aa726b164e18a9854734912/files/mp/public/6aa726b164e18a9854734912/702b0f265dc10dba1eae41c874740bda_patio-01.jpg" },
  { src: "https://base44.app/api/apps/6aa726b164e18a9854734912/files/mp/public/6aa726b164e18a9854734912/0253f8ac518e851db97e84a3fcfa306b_patio-02.jpg" },
  // Fountain photo: blur patch over the house number plaque, in % of the displayed frame
  // (the portrait photo is cropped top/bottom in the 4:3 frame, so 46% of the original height
  // maps to ~43% down the frame; width is uncropped).
  {
    src: "https://base44.app/api/apps/6aa726b164e18a9854734912/files/mp/public/6aa726b164e18a9854734912/5e3e220019fbd804341b97c2982b429d_fountain-01.jpg",
    blur: { left: 51, top: 39.6, width: 8, height: 7 },
  },
  { src: "https://base44.app/api/apps/6aa726b164e18a9854734912/files/mp/public/6aa726b164e18a9854734912/cb0cdb7c7676fccc64a7d394a21e18e0_pool-night-01.jpg", sideways: true },
  { src: "https://base44.app/api/apps/6aa726b164e18a9854734912/files/mp/public/6aa726b164e18a9854734912/5d2555510006c51f4b288d4be3668827_pool-night-02.jpg", sideways: true },
  { src: "https://base44.app/api/apps/6aa726b164e18a9854734912/files/mp/public/6aa726b164e18a9854734912/63d0db74af1a8d4068103f7d5f1a2636_pool-night-03.jpg", sideways: true },
  { src: "https://base44.app/api/apps/6aa726b164e18a9854734912/files/mp/public/6aa726b164e18a9854734912/335a54a4d169fef129263780a0888cff_pool-night-04.jpg", sideways: true },
  { src: "https://base44.app/api/apps/6aa726b164e18a9854734912/files/mp/public/6aa726b164e18a9854734912/e8db879212af38dfbfbece1ce6bf2899_pool-night-05.jpg", sideways: true },
  { src: "https://base44.app/api/apps/6aa726b164e18a9854734912/files/mp/public/6aa726b164e18a9854734912/e24a3a256e860a8504f26ff9fab98c69_pool-night-06.jpg", sideways: true },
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
          {photos.map((p, i) => (
            <div
              key={p.src}
              className="relative aspect-[4/3] overflow-hidden border border-white/10 bg-[#1a1d1a]"
            >
              {p.sideways ? (
                <div className="absolute left-1/2 top-1/2 h-[133.33%] w-[75%] -translate-x-1/2 -translate-y-1/2 -rotate-90">
                  <Image
                    src={p.src}
                    alt={`Carolina Precision Landworks project photo ${i + 1}`}
                    className="w-full h-full object-cover"
                    fittingType="fill"
                  />
                </div>
              ) : (
                <Image
                  src={p.src}
                  alt={`Carolina Precision Landworks project photo ${i + 1}`}
                  className="w-full h-full object-cover"
                  fittingType="fill"
                />
              )}
              {p.blur && (
                <div
                  aria-hidden="true"
                  className="absolute pointer-events-none"
                  style={{
                    left: `${p.blur.left}%`,
                    top: `${p.blur.top}%`,
                    width: `${p.blur.width}%`,
                    height: `${p.blur.height}%`,
                    backdropFilter: "blur(12px)",
                    WebkitBackdropFilter: "blur(12px)",
                  }}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
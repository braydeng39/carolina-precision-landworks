import React from "react";
import {
  Mountain,
  Layers,
  Trees,
  Droplets,
  Flower2,
  Tractor,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    n: "01",
    title: "Hardscaping",
    desc: "Retaining walls, patios, walkways, and stone features built to outlast the seasons. Built solid, level and made to last.",
    icon: Mountain,
  },
  {
    n: "02",
    title: "Landscaping",
    desc: "Softscape design and installation — grading meets green. Beds, sod, plantings, and finish work that complete the transformation.",
    icon: Flower2,
  },
  {
    n: "03",
    title: "Grading",
    desc: "Precision earthmoving and slope correction. We level, contour, and grade for foundations, driveways, and drainage — every inch measured to the tenth.",
    icon: Layers,
  },
  {
    n: "04",
    title: "Land Clearing",
    desc: "Trees, brush, stumps, and debris removed clean. From small lots to full acreage, we open your land for what comes next.",
    icon: Trees,
  },
  {
    n: "05",
    title: "Drainage Solutions",
    desc: "French drains, swales, and hidden channel systems that move water where you want it — protecting your foundation and your investment.",
    icon: Droplets,
  },
  {
    n: "06",
    title: "Site Prep & Excavation",
    desc: "Full-site preparation for builds and renovations. Excavation, trenching, footing digs, and rough grade — the foundation beneath everything.",
    icon: Tractor,
  },
];

export default function Services() {
  return (
    <section id="services" className="relative bg-[#111311] py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-12 gap-4 mb-16 md:mb-24">
          <div className="col-span-12 md:col-span-4">
            <div className="cpl-eyebrow text-[#D96C4B] mb-4">The Capability Matrix</div>
            <h2 className="cpl-display text-4xl md:text-6xl font-bold text-[#F2F2F2] leading-[0.95]">
              What we do.
            </h2>
          </div>
          <div className="col-span-12 md:col-span-5 md:col-start-8 flex items-end">
            <div>
              <p className="text-[#A3A8A3] text-lg leading-relaxed">
                From big commercial jobs to small residential jobs, we do it all —
                one crew, one standard, start to finish. Message us today for your
                free quote.
              </p>
              <p className="mt-5 text-[#F2F2F2] text-sm md:text-base leading-relaxed border-l-2 border-[#D96C4B] pl-4">
                Serving Concord, Charlotte, and Mecklenburg, Cabarrus, Union and Gaston counties.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-white/10">
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.n}
                className="group relative bg-[#111311] p-8 md:p-10 hover:bg-[#1a1d1a] transition-colors duration-500 cursor-pointer overflow-hidden"
              >
                <div className="absolute top-6 right-6 cpl-display text-xs text-[#A3A8A3]/50">
                  {s.n}
                </div>
                <div className="w-12 h-12 border border-[#D96C4B]/40 flex items-center justify-center mb-8 group-hover:border-[#D96C4B] group-hover:bg-[#D96C4B]/10 transition-all">
                  <Icon className="w-5 h-5 text-[#D96C4B]" />
                </div>
                <h3 className="cpl-display text-2xl font-bold text-[#F2F2F2] mb-4 group-hover:text-[#D96C4B] transition-colors">
                  {s.title}
                </h3>
                <p className="text-[#A3A8A3] text-base leading-relaxed mb-8">{s.desc}</p>

                <a
                  href="#quote"
                  className="mt-6 inline-flex items-center gap-2 cpl-display text-xs text-[#F2F2F2] hover:text-[#D96C4B] transition-colors py-3 min-h-[44px]"
                >
                  Request this service
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
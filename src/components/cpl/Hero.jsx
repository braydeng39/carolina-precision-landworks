import React from "react";
import { Image } from "@/components/ui/image";

export default function Hero() {
  return (
    <section id="top" className="relative min-h-screen w-full overflow-hidden bg-[#111311]">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="https://media.base44.com/images/public/6aa726b164e18a9854734912/e530af0a3_generated_252a4b91.jpg"
          alt="Heavy excavator at blue hour over leveled earth"
          className="w-full h-full object-cover"
          fittingType="fill"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#111311] via-[#111311]/70 to-[#111311]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111311] via-transparent to-[#111311]/40" />
      </div>

      {/* Topographic drift overlay */}
      <div className="absolute inset-0 cpl-topo cpl-drift pointer-events-none opacity-60" />

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col justify-center max-w-[1400px] mx-auto px-6 md:px-10 pt-20">
        <div className="max-w-5xl">
          <div className="cpl-eyebrow mb-6 text-[#D96C4B]">
            Hardscaping · Landscaping · Grading · Land Clearing · Drainage · Site Prep & Excavation
          </div>
          <h1 className="cpl-display text-[#F2F2F2] text-[10.5vw] md:text-[5rem] leading-[0.95] font-bold tracking-tight">
            Patios, Retaining Walls &amp;
            <span className="block text-[#D96C4B]">Landscaping in Concord and Charlotte.</span>
          </h1>

          <p className="mt-8 text-[#F2F2F2]/85 text-lg md:text-xl leading-relaxed max-w-2xl font-light">
            Locally owned. We build patios, walls, walkways and complete outdoor spaces.{" "}
            <a href="tel:7043100755" className="text-[#D96C4B] hover:text-[#e08366] transition-colors">
              Call or text 704-310-0755
            </a>{" "}
            for a free quote.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap gap-4">
            <a
              href="#quote"
              className="cpl-display text-sm sm:text-xs px-7 py-4 min-h-[52px] inline-flex items-center justify-center bg-[#D96C4B] text-[#111311] font-semibold hover:bg-[#e08366] transition-colors"
            >
              Request a Quote
            </a>
            <a
              href="tel:7043100755"
              className="cpl-display text-sm sm:text-xs px-7 py-4 min-h-[52px] inline-flex items-center justify-center border border-white/25 text-[#F2F2F2] hover:border-[#D96C4B] hover:text-[#D96C4B] transition-colors"
            >
              Call 704-310-0755
            </a>
            <a
              href="sms:7043100755"
              className="cpl-display text-sm sm:text-xs px-7 py-4 min-h-[52px] inline-flex items-center justify-center border border-white/25 text-[#F2F2F2] hover:border-[#D96C4B] hover:text-[#D96C4B] transition-colors"
            >
              Text Us
            </a>
          </div>
        </div>
      </div>

    </section>
  );
}
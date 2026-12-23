import React from "react";
import { ExternalLink } from "lucide-react";

const faqs = [
  {
    q: "What areas do you serve?",
    a: "We serve Concord, Charlotte, and Mecklenburg, Cabarrus, Union and Gaston counties.",
  },
  {
    q: "How much is a quote, and how fast?",
    a: "Quotes are free, with a 1-day quote turnaround.",
  },
  {
    q: "Are you licensed and insured?",
    a: "Yes. Carolina Precision Landworks is licensed and insured.",
  },
  {
    q: "What kind of projects do you take on?",
    a: "We build patios, retaining walls, walkways and landscaping projects. We do not offer lawn maintenance.",
  },
  {
    q: "How do I get in touch?",
    a: (
      <>
        Text{" "}
        <a
          href="sms:7043100755"
          className="text-[#D96C4B] hover:text-[#e08366] transition-colors"
        >
          704-310-0755
        </a>{" "}
        or use the quote form below.
      </>
    ),
  },
];

export default function Faq() {
  return (
    <section id="faq" className="relative bg-[#111311] py-24 md:py-32 border-t border-white/10">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-12 gap-4 mb-12 md:mb-16">
          <div className="col-span-12 md:col-span-6">
            <div className="cpl-eyebrow text-[#D96C4B] mb-4">FAQ</div>
            <h2 className="cpl-display text-4xl md:text-6xl font-bold text-[#F2F2F2] leading-[0.95]">
              Common<br />questions.
            </h2>
          </div>
          <div className="col-span-12 md:col-span-5 md:col-start-8 flex items-end">
            <p className="text-[#A3A8A3] text-lg leading-relaxed">
              Straight answers before you reach out.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 border-t border-white/10">
          {faqs.map((f) => (
            <div key={f.q} className="py-8 border-b border-white/10">
              <h3 className="cpl-display text-base md:text-lg font-semibold text-[#F2F2F2] mb-3">
                {f.q}
              </h3>
              <p className="text-[#A3A8A3] leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <a
            href="https://www.google.com/maps?cid=7398961605096866004"
            target="_blank"
            rel="noopener noreferrer"
            className="cpl-display text-sm sm:text-xs inline-flex items-center gap-2 min-h-[52px] px-6 border border-white/25 text-[#F2F2F2] hover:border-[#D96C4B] hover:text-[#D96C4B] transition-colors"
          >
            See our Google reviews
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
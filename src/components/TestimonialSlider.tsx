import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import { listTestimonial } from "../data";

export default function TestimonialSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const slideRef = useRef<HTMLDivElement>(null);

  // Auto-slide every 5 seconds
  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      handleNext();
    }, 5000);
    return () => clearInterval(interval);
  }, [activeIndex, isHovered]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? listTestimonial.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === listTestimonial.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-12 bg-gradient-to-b from-white via-teal-50/20 to-white overflow-hidden border-y border-teal-50 perspective-1000">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative">
        <div className="text-center space-y-3 mb-10">
          <span className="px-3 py-1 bg-teal-50 text-teal-700 rounded-full text-[10px] font-extrabold uppercase tracking-widest border border-teal-150 shadow-sm inline-block">
            Bukti Nyata Kepuasan Klien
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-teal-950 tracking-tight leading-normal">
            Apa Kata Mitra & Klien Loyal Kami?
          </h2>
          <p className="text-slate-500 text-xs sm:text-sm max-w-xl mx-auto font-semibold">
            Geser untuk melihat bagaimana sistem otomatisasi web dan perlindungan hukum kami sukses mengangkat marwah usaha mereka.
          </p>
        </div>

        {/* Outer Frame with Teal Glow surrounding White Background */}
        <div 
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative bg-white border border-teal-100 rounded-3xl p-6 sm:p-10 shadow-xl shadow-teal-950/5 hover:border-teal-300 hover:ring-8 hover:ring-teal-100/50 transition-all duration-300 max-w-3xl mx-auto group transform-3d hover-3d-card"
        >
          {/* Quote watermarking */}
          <div className="absolute right-6 top-6 sm:right-10 sm:top-10 text-teal-100/30 group-hover:text-teal-200/50 transition-colors pointer-events-none duration-300">
            <Quote className="w-16 h-16 transform rotate-180 shrink-0" />
          </div>

          <div className="relative min-h-[160px] flex flex-col justify-between">
            {/* Active Testimonial block */}
            <div className="space-y-4">
              {/* Star review scale */}
              <div className="flex items-center gap-1 text-amber-500">
                {Array.from({ length: listTestimonial[activeIndex].stars }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                ))}
              </div>

              {/* Speech translation area with fade transitiion effect */}
              <p className="text-sm sm:text-base text-slate-700 italic font-medium leading-relaxed select-none">
                "{listTestimonial[activeIndex].text}"
              </p>
            </div>

            {/* Client Signature metadata */}
            <div className="flex items-center gap-3 pt-6 border-t border-slate-100/80 mt-6 justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-500 to-teal-700 text-white font-black text-sm flex items-center justify-center border border-teal-100 shadow-md shadow-teal-500/10">
                  {listTestimonial[activeIndex].initial}
                </div>
                <div className="text-left font-sans">
                  <h5 className="text-xs sm:text-sm font-black text-slate-900 leading-tight">
                    {listTestimonial[activeIndex].name}
                  </h5>
                  <p className="text-[10px] sm:text-xs text-teal-600 font-extrabold uppercase tracking-wide mt-0.5">
                    {listTestimonial[activeIndex].role}
                  </p>
                </div>
              </div>

              {/* Pagination counter */}
              <span className="text-[10px] font-mono text-slate-400 font-bold bg-slate-50 border border-slate-100 px-2 py-0.5 rounded-lg">
                {activeIndex + 1} / {listTestimonial.length}
              </span>
            </div>
          </div>

          {/* Navigation Controls on Desktop (absolute hover overlay) */}
          <div className="absolute top-1/2 -left-4 sm:-left-6 transform -translate-y-1/2 z-20">
            <button
              onClick={handlePrev}
              className="w-10 h-10 sm:w-12 sm:h-12 bg-white border border-teal-100 text-teal-700 hover:text-teal-900 rounded-full flex items-center justify-center shadow-lg transition-all hover:scale-105 hover:border-teal-300 hover:bg-teal-50/30 cursor-pointer"
              aria-label="Testimonial sebelumnya"
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>
          <div className="absolute top-1/2 -right-4 sm:-right-6 transform -translate-y-1/2 z-20">
            <button
              onClick={handleNext}
              className="w-10 h-10 sm:w-12 sm:h-12 bg-white border border-teal-100 text-teal-700 hover:text-teal-900 rounded-full flex items-center justify-center shadow-lg transition-all hover:scale-105 hover:border-teal-300 hover:bg-teal-50/30 cursor-pointer"
              aria-label="Testimonial berikutnya"
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>
        </div>

        {/* Slider Indicator Bullets */}
        <div className="flex justify-center items-center gap-1.5 mt-6">
          {listTestimonial.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                activeIndex === idx 
                  ? "w-6 bg-teal-600 shadow-sm" 
                  : "w-2 bg-teal-200/55 hover:bg-teal-400"
              }`}
              aria-label={`Ke testimoni ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

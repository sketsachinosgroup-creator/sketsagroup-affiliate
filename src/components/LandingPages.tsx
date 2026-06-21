import { useState, useEffect } from "react";
import { motion } from "motion/react";
import {
  Check,
  ChevronDown,
  Clock,
  ArrowUpRight,
  ShieldCheck,
  Instagram,
  MessageCircle,
  FileText,
  Layout,
  Award,
  Search,
  Sparkles,
  Globe,
  Database,
  ArrowRight,
  PlayCircle,
  TrendingUp,
  CreditCard,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  websitePackages,
  legalitasPackages,
  sosmedPackages,
  isoPackages,
  listFAQ,
  listTestimonial,
  listPortfolio,
  instagramFeedPortfolio
} from "../data";
import TestimonialSlider from "./TestimonialSlider";

// Shared Countdown Timer Component
export function ScarcityTimer({ message }: { message: string }) {
  const [timeLeft, setTimeLeft] = useState({ hours: 3, mins: 45, secs: 12 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.secs > 0) {
          return { ...prev, secs: prev.secs - 1 };
        } else if (prev.mins > 0) {
          return { ...prev, mins: prev.mins - 1, secs: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, mins: 59, secs: 59 };
        } else {
          // Reset countdown timer
          return { hours: 3, mins: 45, secs: 0 };
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatNum = (num: number) => (num < 10 ? `0${num}` : num);

  return (
    <div className="bg-gradient-to-br from-teal-50 to-white border border-teal-150 rounded-2xl p-6 text-center space-y-4 max-w-2xl mx-auto my-8 shadow-sm">
      <p className="text-xs sm:text-sm font-extrabold text-teal-850 flex items-center justify-center gap-1.5">
        <Clock className="w-5 h-5 text-teal-600 animate-pulse animate-duration-1000 shrink-0" />
        <span>{message}</span>
      </p>
      
      {/* Dynamic Timer boxes */}
      <div className="flex justify-center items-center gap-3">
        <div className="bg-white border border-teal-200 px-3 py-2 rounded-xl shadow-sm min-w-[55px]">
          <span className="block font-mono font-black text-lg text-teal-900 leading-tight">
            {formatNum(timeLeft.hours)}
          </span>
          <span className="text-[9px] text-teal-600 uppercase font-extrabold tracking-wider">Jam</span>
        </div>
        <span className="font-extrabold text-teal-600 text-xl animate-bounce">:</span>
        <div className="bg-white border border-teal-200 px-3 py-2 rounded-xl shadow-sm min-w-[55px]">
          <span className="block font-mono font-black text-lg text-teal-900 leading-tight">
            {formatNum(timeLeft.mins)}
          </span>
          <span className="text-[9px] text-teal-600 uppercase font-extrabold tracking-wider">Menit</span>
        </div>
        <span className="font-extrabold text-teal-600 text-xl animate-bounce">:</span>
        <div className="bg-white border border-teal-200 px-3 py-2 rounded-xl shadow-sm min-w-[55px]">
          <span className="block font-mono font-black text-lg text-teal-900 leading-tight">
            {formatNum(timeLeft.secs)}
          </span>
          <span className="text-[9px] text-teal-600 uppercase font-extrabold tracking-wider">Detik</span>
        </div>
      </div>
      <p className="text-[11px] text-slate-500 italic font-bold">
        Hanya tersisa <strong className="text-teal-600 font-extrabold">3 kuota pengerjaan</strong> untuk antrean periode ini demi menjaga kualitas eksklusifitas produk Anda.
      </p>
    </div>
  );
}

// 1. BERANDA (HOME) SCREEN
export function BerandaView({ onNavigate }: { onNavigate: (view: string) => void }) {
  return (
    <div className="space-y-24 scroll-fade pb-16">
      
      {/* Hero Header */}
      <section className="relative pt-10 pb-16 lg:pt-16 lg:pb-24 overflow-hidden bg-gradient-to-b from-teal-50/65 via-white to-slate-50/60">
        <div className="absolute inset-0 pointer-events-none z-0">
          <div className="absolute top-[10%] left-[-15%] w-[40%] h-[40%] bg-teal-500/10 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-[5%] right-[-10%] w-[45%] h-[45%] bg-teal-555/5 rounded-full blur-[120px]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center text-left">
            
            {/* Value Proposition with elegant motion animations */}
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left perspective-1000">
              <motion.div
                initial={{ opacity: 0, y: 15, rotateX: 6 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#ccfbf1]/50 text-[#0f766e] rounded-full text-[11px] font-extrabold tracking-wider uppercase border border-[#99f6e4]/40 shadow-xs"
              >
                <span className="w-2 h-2 rounded-full bg-[#0d9488]"></span>
                <span>#1 Digital & Creative Partner</span>
              </motion.div>
              
              <motion.h1
                initial={{ opacity: 0, y: 35, rotateX: 10 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="text-3.5xl sm:text-4.5xl lg:text-5.5xl font-black text-slate-900 tracking-tight leading-[1.12] transform-3d"
              >
                Jasa Pembuatan <span className="text-[#0d9488] font-black">Website,</span> <span className="text-[#0d9488] font-black">Legalitas</span> & Konten Sosmed
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.25, ease: "easeOut" }}
                className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-xl mx-auto lg:mx-0 font-medium"
              >
                <strong className="text-slate-900 font-semibold">Sketsa Group</strong> adalah *One-Stop Solution* premium untuk pengurusan legalitas hukum, sistem digitalisasi bisnis mandiri, hingga pengelolaan akun media sosial secara profesional.
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.35, ease: "easeOut" }}
                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2"
              >
                <a
                  href="https://wa.me/6285878617085"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-6 py-4 bg-[#0d9488] hover:bg-[#0f766e] text-white rounded-xl font-bold text-xs tracking-wide shadow-sm transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-5 h-5 text-white" />
                  <span>Konsultasi Gratis Sekarang</span>
                </a>
                <button
                  onClick={() => onNavigate("website")}
                  className="w-full sm:w-auto px-6 py-4 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200/80 rounded-xl font-bold text-xs transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Lihat Semua Layanan</span>
                  <ArrowRight className="w-4 h-4 text-slate-400" />
                </button>
              </motion.div>
            </div>

            {/* Simulated Dynamic Google Results Grid */}
            <div className="lg:col-span-6 relative mt-4 lg:mt-0">
              <div className="relative mx-auto max-w-[450px] lg:max-w-none">
                <div className="absolute -inset-4 bg-teal-500/10 rounded-[2.5rem] blur-2xl z-0"></div>
                
                {/* Visual Glassmorphism Terminal Card */}
                <div className="relative z-10 bg-white rounded-2xl border border-teal-100 shadow-xl p-4 sm:p-5 space-y-4">
                  <div className="flex justify-between items-center pb-2.5 border-b border-slate-100">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-400"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                    </div>
                    <span className="text-[9px] font-mono text-teal-600 font-bold">sketsagroup.id/profesional-builder</span>
                    <div className="w-4"></div>
                  </div>

                  <div className="p-5 sm:p-6 bg-gradient-to-br from-[#064e43]/95 to-[#04342d] text-white rounded-2xl space-y-4 relative overflow-hidden border border-[#04342d]">
                    <div className="absolute right-[-10%] top-[-10%] w-32 h-32 bg-teal-400/10 rounded-full blur-2xl"></div>
                    <span className="px-3 py-1 bg-[#0d5e53] rounded-full text-[8.5px] font-black tracking-widest uppercase border border-teal-600/30 text-teal-300 shadow-xs inline-block">
                      SKETSA CREATIVE
                    </span>
                    <h3 className="text-lg sm:text-xl font-black leading-snug text-white">
                      Website Bukan Cuma Biar Kelihatan Keren!
                    </h3>
                    <p className="text-[11px] text-teal-100/80 leading-relaxed font-semibold">
                      Tapi untuk membuat bisnis Anda jauh lebih kredibel, profesional, dan siap mendatangkan banjir pesanan secara otomatis.
                    </p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                      <div className="p-2.5 bg-[#043b32]/80 rounded-xl border border-teal-600/15 flex items-center gap-2 shadow-xs transition-colors hover:bg-[#054339]">
                        <div className="bg-[#0b5c51] p-1 rounded-lg">
                          <ShieldCheck className="w-4 h-4 text-teal-300 shrink-0" />
                        </div>
                        <span className="text-[10px] font-extrabold text-teal-50">Bisnis Jauh Lebih Kredibel</span>
                      </div>
                      <div className="p-2.5 bg-[#043b32]/80 rounded-xl border border-teal-600/15 flex items-center gap-2 shadow-xs transition-colors hover:bg-[#054339]">
                        <div className="bg-[#0b5c51] p-1 rounded-lg">
                          <Search className="w-4 h-4 text-teal-300 shrink-0" />
                        </div>
                        <span className="text-[10px] font-extrabold text-teal-50">Siap Tampil di Google Search</span>
                      </div>
                      <div className="p-2.5 bg-[#043b32]/80 rounded-xl border border-teal-600/15 flex items-center gap-2 shadow-xs transition-colors hover:bg-[#054339]">
                        <div className="bg-[#0b5c51] p-1 rounded-lg">
                          <Layout className="w-4 h-4 text-teal-300 shrink-0" />
                        </div>
                        <span className="text-[10px] font-extrabold text-teal-50 font-sans">Mudah Share Katalog</span>
                      </div>
                      <div className="p-2.5 bg-[#043b32]/80 rounded-xl border border-teal-600/15 flex items-center gap-2 shadow-xs transition-colors hover:bg-[#054339]">
                        <div className="bg-[#0b5c51] p-1 rounded-lg">
                          <TrendingUp className="w-4 h-4 text-teal-300 shrink-0" />
                        </div>
                        <span className="text-[10px] font-extrabold text-teal-50 font-sans">Optimal untuk Iklan Ads</span>
                      </div>
                    </div>
                  </div>

                  {/* Mock Google Search Result */}
                  <div className="p-4 bg-slate-50/75 border border-teal-100 rounded-2xl space-y-1.5 text-left font-sans">
                    <div className="flex items-center gap-1.5 text-[9px] text-[#0d5e53] font-black uppercase tracking-wider">
                      <Globe className="w-3.5 h-3.5 text-teal-600" />
                      <span>Google Search Results</span>
                    </div>
                    <div className="text-xs font-bold text-teal-900 hover:underline">
                      Jasa Pembuatan Website Terbaik – Sketsa Group
                    </div>
                    <div className="text-[10px] text-teal-600 font-extrabold font-mono">https://sketsagroup.id</div>
                    <p className="text-[11px] text-slate-500 leading-relaxed font-semibold">
                      Jasa pembuatan website company profile, landing page, dan sistem member area autopilot terbaik di Indonesia.
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Social Proof Brands */}
      <section className="py-8 bg-white border-y border-teal-150">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <p className="text-[10px] font-extrabold text-teal-500 tracking-widest uppercase">
            Telah Membantu & Dipercaya Lebih Dari 30++ Brand UMKM & Korporasi Nasional
          </p>
          <div className="flex flex-wrap justify-center items-center gap-6 sm:gap-12 opacity-80">
            <span className="flex items-center gap-1.5 font-extrabold text-sm text-[#14b8a6] hover:text-teal-300 transition-colors">
              <Sparkles className="w-4 h-4 text-teal-400" /> ToraniHouse.id
            </span>
            <span className="flex items-center gap-1.5 font-extrabold text-sm text-[#14b8a6] hover:text-teal-300 transition-colors">
              <Award className="w-4 h-4 text-teal-400" /> Marfly.id
            </span>
            <span className="flex items-center gap-1.5 font-extrabold text-sm text-[#14b8a6] hover:text-teal-300 transition-colors">
              <Globe className="w-4 h-4 text-teal-400" /> @csc.pekalongan
            </span>
            <span className="flex items-center gap-1.5 font-extrabold text-sm text-[#14b8a6] hover:text-teal-300 transition-colors">
              <Layout className="w-4 h-4 text-teal-400" /> @nalar_artistik
            </span>
          </div>
        </div>
      </section>

      {/* Value Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="px-3 py-1 bg-teal-50 text-teal-700 rounded-full text-[10px] font-bold uppercase tracking-wider border border-teal-150">
            Investasi Resmi Bernilai Tinggi
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-teal-950 tracking-tight">
            Mengapa Mempercayakan Bisnis Anda Pada Sketsa?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-teal-100 p-6 rounded-2xl shadow-sm hover:border-teal-300 hover:ring-8 hover:ring-teal-100/50 hover:scale-[1.015] transition-all duration-300 group text-left">
            <div className="w-10 h-10 bg-teal-50 rounded-xl flex items-center justify-center text-teal-600 mb-5 group-hover:bg-teal-600 group-hover:text-white transition-all duration-300 shadow-xs">
              <Database className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-teal-900 mb-1.5">Solusi Bisnis All-In-One</h3>
            <p className="text-slate-650 text-xs sm:text-sm leading-relaxed font-semibold">
              Tidak perlu membuang energi terpecah mencari badan hukum di kantor legal, mencari programmer luar, dan agency konten terpisah. Kami sediakan di bawah koordinasi satu manajemen yang ringkas.
            </p>
          </div>

          <div className="bg-white border border-teal-100 p-6 rounded-2xl shadow-sm hover:border-teal-300 hover:ring-8 hover:ring-teal-100/50 hover:scale-[1.015] transition-all duration-300 group text-left">
            <div className="w-10 h-10 bg-teal-50 rounded-xl flex items-center justify-center text-teal-600 mb-5 group-hover:bg-teal-600 group-hover:text-white transition-all duration-300 shadow-xs">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-teal-900 mb-1.5">Proses Bergaransi & Absah</h3>
            <p className="text-slate-655 text-slate-600 text-xs sm:text-sm leading-relaxed font-semibold">
              Semua berkas akta pendirian, sertifikat NIB, dan kode KBLI ditangani oleh praktisi hukum berpengalaman yang terafiliasi dengan sistem resmi OSS Republik Indonesia.
            </p>
          </div>

          <div className="bg-white border border-teal-100 p-6 rounded-2xl shadow-sm hover:border-teal-300 hover:ring-8 hover:ring-teal-100/50 hover:scale-[1.015] transition-all duration-300 group text-left">
            <div className="w-10 h-10 bg-teal-50 rounded-xl flex items-center justify-center text-teal-600 mb-5 group-hover:bg-teal-600 group-hover:text-white transition-all duration-300 shadow-xs">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-teal-900 mb-1.5">Arsitektur Unik Kustom</h3>
            <p className="text-slate-655 text-slate-600 text-xs sm:text-sm leading-relaxed font-semibold">
              Kami tidak menggunakan template murahan yang membosankan. Desain layout website, struktur copywriting promo, dan materi posting konten dirancang dari scratch demi menonjolkan marwah keunikan brand Anda.
            </p>
          </div>
        </div>
      </section>

      {/* Dynamic Testimonial Slider Component */}
      <TestimonialSlider />

      {/* Mid Poster Banner */}
      <section className="bg-gradient-to-br from-teal-50/70 via-white to-teal-50/50 border border-teal-150 text-slate-800 rounded-2xl mx-4 sm:mx-6 lg:mx-8 py-10 px-6 sm:px-12 relative overflow-hidden shadow-sm">
        <div className="absolute inset-0 bg-[radial-gradient(#14a393_1.2px,transparent_1.2px)] [background-size:20px_20px] opacity-[0.03]"></div>
        <div className="relative z-10 max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-center text-left">
          <div className="space-y-4">
            <span className="px-3 py-1 bg-teal-50 border border-teal-150 text-teal-700 rounded-full text-[10px] font-bold uppercase tracking-wider">
              Solusi Tepat Guna
            </span>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight leading-snug text-teal-900">
              Jujur, Klien Kami Juga Kaget!
            </h2>
            <p className="text-slate-650 text-xs sm:text-sm leading-relaxed font-semibold">
              Banyak pengusaha menduga integrasi sistem otomatisasi e-commerce (seperti portal login member di `member.marfly.id`) memerlukan modal ratusan juta dan menyita waktu berbulan-bulan. 
              <br className="hidden sm:block" />
              Bersama Sketsa Group, proses pengerjaan yang rumit dipangkas tuntas. Anda cukup mengawasi alur orderan, sementara instruksi coding, hosting, dan brief digarap oleh tim kami.
            </p>
          </div>

          <div className="bg-white border border-teal-100 p-5 rounded-2xl space-y-4 shadow-sm">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-teal-700">Efisiensi Bersama Sketsa Group</h4>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between font-bold text-slate-700">
                <span>Rata-Rata Waktu Rilise Website</span>
                <span className="text-teal-600 font-extrabold">7-14 Hari</span>
              </div>
              <div className="h-1 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-teal-600" style={{ width: "100%" }}></div>
              </div>
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between font-bold text-slate-700">
                <span>Kelengkapan Berkas Hukum</span>
                <span className="text-teal-600 font-extrabold">100% Terdaftar OSS</span>
              </div>
              <div className="h-1 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-teal-600" style={{ width: "100%" }}></div>
              </div>
            </div>
            <div className="pt-2 flex gap-3">
              <button
                onClick={() => onNavigate("portfolio")}
                className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-black transition-all cursor-pointer shadow-md shadow-teal-600/10"
              >
                Lihat Hasil Nyata
              </button>
              <a
                href="https://wa.me/6285878617085"
                target="_blank"
                className="px-4 py-2 border border-teal-250 hover:bg-teal-50/50 text-teal-700 rounded-xl text-xs font-semibold transition-all flex items-center justify-center"
              >
                Tanya Konsultan
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

// 2. JASA WEBSITE SCREEN
export function JasaWebsiteView({
  onNavigate,
  onPickPackage
}: {
  onNavigate: (view: string) => void;
  onPickPackage: (service: "website" | "legalitas" | "sosmed", pkgName: string, price: number) => void;
}) {
  return (
    <div className="space-y-12 scroll-fade pb-16 text-left">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="px-3.5 py-1 bg-teal-50 text-teal-700 rounded-full text-[10px] font-bold uppercase tracking-wider border border-teal-150">
          Digitalisasi Bisnis
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-teal-950 tracking-tight leading-tight">
          Website Bukan Cuma Biar Kelihatan Keren! Tapi Bikin Bisnis Anda <span className="text-teal-600">10x Lebih Dipercaya</span>
        </h1>
        <p className="text-slate-600 text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto font-medium">
          Kecepatan memuat halaman, struktur penawaran copywriting persuasif, dan kemudahan check-out adalah kunci utama merubah ratusan ribu pengunjung iklan menjadi pembeli setia secara berkelanjutan.
        </p>
      </div>

      {/* Website Three Pillars */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-2">
        <div className="bg-white border border-teal-100 p-5 rounded-2xl shadow-sm text-left flex flex-col justify-between hover:border-teal-350 hover:shadow-lg transition-all duration-300">
          <div className="space-y-4">
            <div className="w-10 h-10 bg-teal-50 rounded-xl flex items-center justify-center text-teal-605 text-teal-600 font-extrabold text-sm shadow-xs">
              <Globe className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-teal-900">Company Profile Company Website</h3>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-semibold">
              Membangun kehadiran digital profesional dengan memajang struktur legalitas pendirian PT, katalog produk andalan, rekam jejak capaian, serta alamat kantor guna mengikat wibawa dan keyakinan klien korporasi besar.
            </p>
          </div>
        </div>

        <div className="bg-white border border-teal-100 p-5 rounded-2xl shadow-sm text-left flex flex-col justify-between hover:border-teal-350 hover:shadow-lg transition-all duration-300">
          <div className="space-y-4">
            <div className="w-10 h-10 bg-teal-50 rounded-xl flex items-center justify-center text-teal-605 text-teal-600 font-extrabold text-sm shadow-xs">
              <TrendingUp className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-teal-900">Landing Page Penjualan</h3>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-semibold">
              Halaman promosi tunggal super fokus yang dirancang tanpa hambatan navigasi luar. Menuntun prospek pembaca melewati runtutan copywriting emosional hingga melakukan checkout otomatis ke admin WhatsApp Anda.
            </p>
          </div>
        </div>

        <div className="bg-white border border-teal-100 p-5 rounded-2xl shadow-sm text-left flex flex-col justify-between hover:border-teal-350 hover:shadow-lg transition-all duration-300">
          <div className="space-y-4">
            <div className="w-10 h-10 bg-teal-50 rounded-xl flex items-center justify-center text-teal-650 text-teal-600 font-extrabold text-sm shadow-xs">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-teal-900">Member Area & Reseller Portal</h3>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-semibold">
              Sistem manajemen keanggotaan terotomatisasi (seperti portofolio member.marfly.id kami). Menyediakan dasbor melacak komisi afiliasi, mengunduh file materi promosi, serta meregistrasi agen baru berbayar secara mandiri.
            </p>
          </div>
        </div>
      </div>

      {/* marfly.id Highlight Block inside responsive website services */}
      <div className="bg-gradient-to-br from-teal-50/70 via-white to-teal-50/50 border border-teal-150 text-slate-800 rounded-3xl p-6 sm:p-10 relative overflow-hidden shadow-sm">
        <div className="absolute inset-0 bg-[radial-gradient(#14a393_1.2px,transparent_1.2px)] [background-size:20px_20px] opacity-[0.03]"></div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10 text-left">
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-teal-50 border border-teal-150 rounded-full text-[10px] font-black uppercase text-teal-700 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-teal-600" />
              <span>E-Commerce Portfolio Live Demo</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
              Portofolio Unggulan: marfly.id <span className="text-[#0d9488] block text-lg sm:text-xl font-extrabold mt-1">Situs Online Shop & Member Area Premium</span>
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-semibold">
              Saksikan langsung video rekaman uji coba sistem e-commerce serta registrasi member terotomatisasi di samping! Kami dipercaya oleh brand apparel **Marfly** untuk membangun gerbang penjualan modern yang responsif, lengkap dengan integrasi pendaftaran afiliasi mandiri, auto-pembayaran instan, dan halaman komisi real-time.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href="https://member.marfly.id/member-area/login/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 bg-[#0d9488] hover:bg-[#0f766e] text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 shadow-sm transition-all hover:scale-[1.02]"
              >
                <span>Uji Portal Live member.marfly.id</span>
                <ArrowUpRight className="w-4 h-4 text-white" />
              </a>
              <a
                href="https://marfly.id/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 bg-white border border-teal-200 hover:bg-slate-50 text-slate-800 font-semibold text-xs rounded-xl flex items-center justify-center gap-1.5 shadow-xs transition-all hover:scale-[1.02]"
              >
                <span>Buka Toko marfly.id</span>
                <Globe className="w-4 h-4 text-slate-500" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {/* Embedded YouTube Showcase representing marfly.id E-Commerce system */}
            <div className="aspect-video w-full rounded-2xl overflow-hidden shadow-md border border-teal-100 bg-black relative group">
              <iframe
                src="https://www.youtube.com/embed/U5-__zq6J3s?autoplay=0&mute=1&loop=1&playlist=U5-__zq6J3s&controls=1&rel=0&modestbranding=1"
                title="Demo Video E-Commerce marfly.id"
                className="w-full h-full border-0 absolute inset-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
            
            <div className="bg-white border border-teal-100 p-4 rounded-xl space-y-2.5 shadow-xs">
              <h4 className="text-[10px] font-black uppercase tracking-widest text-[#0d9488]">Sistem Otomatisasi Terintegrasi Video di Atas:</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-slate-600 font-semibold">
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#0d9488] shrink-0" />
                  <span>Registrasi Kemitraan Autopilot</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#0d9488] shrink-0" />
                  <span>Sistem Hitung Komisi Amali</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#0d9488] shrink-0" />
                  <span>Kupon Potongan Diskon Masal</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#0d9488] shrink-0" />
                  <span>Layout Responsive Premium</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Pricing Matrix */}
      <div className="space-y-8 pt-4">
        <h2 className="text-2xl font-black text-teal-950 text-center">Investasi Paket Pembangunan Website</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch perspective-1000">
          {websitePackages.map((pkg) => {
            const isBest = pkg.badge !== undefined;
            return (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 35, rotateX: 4, rotateY: -1, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0, rotateY: 0, scale: 1 }}
                viewport={{ once: true, margin: "-45px" }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className={`bg-white border rounded-2xl p-6 shadow-sm flex flex-col justify-between relative transition-all duration-300 transform-3d hover-3d-card ${
                  isBest 
                    ? "border-2 border-teal-605 border-teal-600 ring-4 ring-teal-600/5 shadow-md shadow-teal-600/10 hover:ring-8 hover:ring-teal-100/50" 
                    : "border-teal-250 hover:border-teal-300 hover:ring-8 hover:ring-teal-100/40"
                }`}
              >
                {pkg.badge && (
                  <span className="absolute -top-3.5 left-1/2 transform -translate-x-1/2 px-4 py-1.5 bg-teal-600 text-white font-extrabold text-[9px] tracking-widest rounded-full shadow-sm uppercase">
                    {pkg.badge}
                  </span>
                )}
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-black text-teal-900">{pkg.name}</h3>
                    <p className="text-teal-750 text-[11px] font-bold leading-normal mt-1 min-h-[36px]">
                      {pkg.description}
                    </p>
                  </div>
                  <div className="py-2.5 border-y border-teal-100">
                    <span className="text-[10px] text-teal-605 text-teal-600 font-extrabold block uppercase tracking-wider">
                      Investasi Sekali Bayar
                    </span>
                    <span className="text-2xl font-black text-teal-950 font-mono">
                      Rp{pkg.price.toLocaleString("id-ID")}
                    </span>
                  </div>
                  <ul className="space-y-2 text-xs text-slate-650 text-left">
                    {pkg.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                        <span className="font-semibold">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-6">
                  <button
                    onClick={() => onPickPackage("website", pkg.name, pkg.price)}
                    className={`w-full py-3.5 rounded-xl font-black text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-sm ${
                      isBest
                        ? "bg-teal-600 hover:bg-teal-700 text-white"
                        : "bg-white border-2 border-teal-200 hover:bg-teal-50 text-teal-850"
                    }`}
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>Pilih Paket {pkg.name}</span>
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <ScarcityTimer message="⚠️ Penawaran Terbatas: Potongan Harga Paket Web Developer Berakhir Dalam:" />
    </div>
  );
}

// 3. JASA LEGALITAS SCREEN
export function JasaLegalitasView({
  onNavigate,
  onPickPackage
}: {
  onNavigate: (view: string) => void;
  onPickPackage: (service: "website" | "legalitas" | "sosmed", pkgName: string, price: number) => void;
}) {
  return (
    <div className="space-y-12 scroll-fade pb-16 text-left">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="px-3.5 py-1 bg-teal-50 text-teal-700 rounded-full text-[10px] font-bold uppercase tracking-wider border border-teal-150">
          Kepatuhan Regulasi Resmi
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-teal-950 tracking-tight leading-tight">
          Jangan Tunggu Akun Toko Dibekukan! Amankan Fondasi Bisnis Anda
        </h1>
        <p className="text-slate-600 text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto font-medium">
          Keabsahan Nomor Induk Berusaha (NIB) dan NPWP Badan Usaha adalah syarat mutlak pendaftaran merchant di merchant bank, toko e-commerce nasional, TikTok Shop, serta melancarkan ekosistem keuangan audit perbankan.
        </p>
      </div>

      {/* Services Checklist */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
        <div className="bg-white border border-teal-100 p-5 rounded-2xl shadow-sm text-left space-y-3 hover:border-teal-300 hover:shadow-md transition-all duration-300">
          <div className="w-10 h-10 bg-teal-50 rounded-xl flex items-center justify-center text-teal-700 font-extrabold text-xs font-mono shadow-xs">
            NIB
          </div>
          <h3 className="font-bold text-teal-900 text-sm">Nomor Induk Berusaha</h3>
          <p className="text-slate-600 text-xs leading-relaxed font-semibold">
            Identitas utama pelaku usaha dagang digital guna klaim bantuan BPUM, perizinan PIRT, sertifikasi keabsahan lokal, sertifikasi halal, dan pembacaan KBLI bebas hambatan fiskal.
          </p>
        </div>

        <div className="bg-white border border-teal-100 p-5 rounded-2xl shadow-sm text-left space-y-3 hover:border-teal-300 hover:shadow-md transition-all duration-300">
          <div className="w-10 h-10 bg-teal-50 rounded-xl flex items-center justify-center text-teal-700 font-extrabold text-xs font-mono shadow-xs">
            UMKM
          </div>
          <h3 className="font-bold text-teal-900 text-sm">Legalitas Usaha UMKM</h3>
          <p className="text-slate-600 text-xs leading-relaxed font-semibold">
            Pemenuhan restu izin operasional khusus skala mikro rumahan (seperti SPP-PIRT) demi menjamin keamanan konsumsi and reputasi produk fisik Anda.
          </p>
        </div>

        <div className="bg-white border border-teal-100 p-5 rounded-2xl shadow-sm text-left space-y-3 hover:border-teal-300 hover:shadow-md transition-all duration-300">
          <div className="w-10 h-10 bg-teal-50 rounded-xl flex items-center justify-center text-teal-700 font-extrabold text-xs font-mono shadow-xs">
            PT
          </div>
          <h3 className="font-bold text-teal-900 text-sm">PT Perseorangan / CV</h3>
          <p className="text-slate-600 text-xs leading-relaxed font-semibold">
            Pemisahan kekayaan pribadi dengan berbadan hukum perseroan terbatas (PT) perseorangan secara sah di bawah pengesahan mutlak SK Kemenkumham RI.
          </p>
        </div>

        <div className="bg-white border border-teal-100 p-5 rounded-2xl shadow-sm text-left space-y-3 hover:border-teal-300 hover:shadow-md transition-all duration-300">
          <div className="w-10 h-10 bg-teal-50 rounded-xl flex items-center justify-center text-teal-700 font-extrabold text-xs font-mono shadow-xs">
            KBLI
          </div>
          <h3 className="font-bold text-teal-900 text-sm">Penyelarasan KBLI</h3>
          <p className="text-slate-600 text-xs leading-relaxed font-semibold">
            Klasifikasi Baku Lapangan Usaha Indonesia terarah sehingga pelaporan pajak tahunan, penataan rekening instansi bank, dan izin operasional berjalan mulus.
          </p>
        </div>
      </div>

      {/* Legality Urgency Box */}
      <div className="bg-gradient-to-br from-teal-50/70 via-white to-teal-50/50 border border-teal-150 text-slate-800 rounded-2xl p-6 sm:p-10 relative overflow-hidden shadow-sm">
        <div className="absolute inset-0 bg-[radial-gradient(#14a393_1.2px,transparent_1.2px)] [background-size:20px_20px] opacity-[0.03]"></div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center relative z-10 text-left">
          <div className="space-y-4">
            <span className="px-3 py-1 bg-teal-50 border border-teal-150 text-teal-700 rounded-full text-[10px] font-bold uppercase tracking-wider">
              Proteksi Bisnis Berkelanjutan
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-teal-900 tracking-tight leading-normal">
              Beri Proteksi Penuh & Wibawa Hukum Pada Brand Anda
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-semibold">
              Wiraswasta yang melek hukum memitigasi risiko pembekuan rekening usaha, siap bermitra dalam kolaborasi B2B bernilai tinggi, dapat mengurus pengajuan modal Kredit Usaha Rakyat (KUR) instan, memiliki jaminan perlindungan aset kekayaan pribadi, serta lebih disegani prospek pasar korporat besar.
            </p>
          </div>
          <div className="bg-white border border-teal-100 p-5 rounded-2xl space-y-4 shadow-sm">
            <h4 className="text-xs font-bold text-teal-700 uppercase tracking-widest flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-teal-600 animate-pulse" />
              <span>Garansi 100% Berkas Terbit Resmi</span>
            </h4>
            <p className="text-xs text-slate-500 font-medium">
              Kami pastikan silsilah nama badan hukum PT baru dicek hak ciptanya di Ditjen AHU Kemenkumham, pendaftaran diisi jujur, diproses hingga SK pengesahan dicetak, and akun OSS diserahterjemahkan kepada Anda seutuhnya.
            </p>
            <div className="border-t border-slate-100 pt-3 flex flex-col sm:flex-row items-center justify-between gap-3">
              <span className="text-[11px] text-teal-700 font-extrabold">🔥 Sisa Subsidi Kuota PT Akhir Pekan Ini!</span>
              <a
                href="https://wa.me/6285878617085"
                target="_blank"
                className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-black shadow-md transition-all text-center w-full sm:w-auto"
              >
                Klaim Kuota Subsidi
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Pricing packages Legality */}
      <div className="space-y-8 pt-4">
        <h2 className="text-2xl font-black text-teal-950 text-center">Investasi Pengurusan Legalitas Berusaha</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {legalitasPackages.map((pkg) => {
            const isBest = pkg.badge !== undefined;
            return (
              <div
                key={pkg.id}
                className={`bg-white border rounded-2xl p-6 shadow-sm flex flex-col justify-between relative transition-all duration-300 hover:scale-[1.015] ${
                  isBest 
                    ? "border-2 border-teal-605 border-teal-600 ring-4 ring-teal-600/5 shadow-md shadow-teal-600/10 hover:ring-8 hover:ring-teal-100/50" 
                    : "border-teal-250 hover:border-teal-300 hover:ring-8 hover:ring-teal-100/40"
                }`}
              >
                {pkg.badge && (
                  <span className="absolute -top-3.5 left-1/2 transform -translate-x-1/2 px-4 py-1.5 bg-teal-600 text-white font-extrabold text-[9px] tracking-widest rounded-full shadow-sm uppercase">
                    {pkg.badge}
                  </span>
                )}
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-black text-teal-900">{pkg.name}</h3>
                    <p className="text-teal-750 text-[11px] font-bold leading-normal mt-1 min-h-[36px]">
                      {pkg.description}
                    </p>
                  </div>
                  <div className="py-2.5 border-y border-teal-100">
                    <span className="text-[10px] text-teal-605 text-teal-600 font-extrabold block uppercase tracking-wider">
                      Investasi Sekali Bayar
                    </span>
                    <span className="text-2xl font-black text-teal-950 font-mono">
                      Rp{pkg.price.toLocaleString("id-ID")}
                    </span>
                  </div>
                  <ul className="space-y-2 text-xs text-slate-650 text-left">
                    {pkg.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                        <span className="font-semibold">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-6">
                  <button
                    onClick={() => onPickPackage("legalitas", pkg.name, pkg.price)}
                    className={`w-full py-3.5 rounded-xl font-black text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-sm ${
                      isBest
                        ? "bg-teal-600 hover:bg-teal-700 text-white animate-pulse"
                        : "bg-white border-2 border-teal-200 hover:bg-teal-50 text-teal-850"
                    }`}
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>Pilih Paket {pkg.name}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// 4. JASA KONTEN & SOSMED SCREEN
export function JasaSosmedView({
  onNavigate,
  onPickPackage
}: {
  onNavigate: (view: string) => void;
  onPickPackage: (service: "website" | "legalitas" | "sosmed", pkgName: string, price: number) => void;
}) {
  return (
    <div className="space-y-12 scroll-fade pb-16 text-left">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="px-3.5 py-1 bg-teal-50 text-teal-700 rounded-full text-[10px] font-bold uppercase tracking-wider border border-teal-150">
          Kreativitas & Audiens
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-teal-950 tracking-tight leading-tight">
          Pernah Dengar Istilah <span className="text-teal-600">"Content is King"</span>?
        </h1>
        <p className="text-slate-600 text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto font-medium">
          Di zaman media digital, siapa saja yang memegang atensi audiens terbesar adalah pemenang ceruk pasar. Namun, konten yang estetis semata hanyalah kosmetik belaka apabila gagal merangsang emosi keyakinan audiens untuk membeli produk Anda.
        </p>
      </div>

      {/* Instagram Design Feed Highlight Requested by User */}
      <div className="bg-gradient-to-br from-teal-50/70 via-white to-teal-50/50 border border-teal-150 text-slate-850 rounded-3xl p-6 sm:p-8 relative shadow-sm max-w-4xl mx-auto">
        <div className="absolute inset-0 bg-[radial-gradient(#14a393_1.2px,transparent_1.2px)] [background-size:20px_20px] opacity-[0.03]"></div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10 text-left">
          
          {/* Mock Instagram Feed Frame */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="w-full max-w-[270px] bg-slate-50 border-[5px] border-slate-200 rounded-[2rem] p-3 shadow-xl relative space-y-2">
              <div className="absolute top-1 left-1/2 transform -translate-x-1/2 w-16 h-2 bg-slate-200 rounded-full z-20"></div>
              
              <div className="flex items-center space-x-2 pt-1 border-b border-slate-100 pb-1.5 justify-between">
                <div className="flex items-center space-x-1.5">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-teal-600 to-teal-400 p-[1.5px] items-center justify-center">
                    <div className="w-full h-full bg-white rounded-full flex items-center justify-center text-[7px] font-black text-teal-700">S</div>
                  </div>
                  <span className="text-[9px] font-bold text-teal-900">sketsachinos</span>
                </div>
                <Instagram className="w-3.5 h-3.5 text-teal-600" />
              </div>

              {/* Design graphics mocking image DXtvp22k0z1 */}
              <div className="aspect-square bg-slate-900 border border-slate-100 rounded-lg overflow-hidden relative">
                <img
                  src={instagramFeedPortfolio.imgSrc}
                  alt="Creative Agency Instagram Feed Post"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="flex items-center justify-between text-[10px] text-teal-950 px-1 pt-1 border-t border-slate-100">
                <span className="font-extrabold text-teal-805">✨ Best Value Design</span>
                <span className="text-[8px] text-slate-500 font-mono">DXtvp22k0z1</span>
              </div>
            </div>
          </div>

          {/* Explanation Portfolio */}
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-teal-50 border border-teal-150 text-teal-800 rounded-full text-[9px] font-extrabold uppercase tracking-wider">
              <Instagram className="w-3.5 h-3.5 text-teal-600" />
              <span>Portofolio Desain Instagram Feed</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-teal-900 tracking-tight leading-snug">
              Desain Feed Instagram Teruji - {instagramFeedPortfolio.title}
            </h3>
            <p className="text-slate-655 text-xs leading-relaxed font-semibold">
              Kunjungi feed Instagram resmi kami untuk melihat contoh nyata visual estetis premium yang mendongkrak brand authority. Kami menyelaraskan naskah caption, riset trend hashtag mingguan, dan pengolahan skema warna Tosca guna mengikat rasa yakin audiens secara natural.
            </p>
            <div className="pt-2">
              <a
                href={instagramFeedPortfolio.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-black text-xs rounded-xl shadow-md transition-all"
              >
                <span>Buka Portofolio Instagram Feed</span>
                <ArrowUpRight className="w-4 h-4 text-white" />
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* Pricing packages Sosmed */}
      <div className="space-y-8 pt-4">
        <h2 className="text-2xl font-black text-teal-950 text-center">Investasi Bulanan Pengelolaan Sosial Media</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {sosmedPackages.map((pkg) => {
            const isBest = pkg.badge !== undefined;
            return (
              <div
                key={pkg.id}
                className={`bg-white border rounded-2xl p-6 shadow-sm flex flex-col justify-between relative transition-all duration-300 hover:scale-[1.015] ${
                  isBest 
                    ? "border-2 border-teal-605 border-teal-600 ring-4 ring-teal-600/5 shadow-md shadow-teal-600/10 hover:ring-8 hover:ring-teal-100/50" 
                    : "border-teal-200 hover:border-teal-300 hover:ring-8 hover:ring-teal-100/40"
                }`}
              >
                {pkg.badge && (
                  <span className="absolute -top-3.5 left-1/2 transform -translate-x-1/2 px-4 py-1.5 bg-teal-600 text-white font-extrabold text-[9px] tracking-widest rounded-full shadow-md uppercase">
                    {pkg.badge}
                  </span>
                )}
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-black text-teal-900">{pkg.name}</h3>
                    <p className="text-teal-750 text-[11px] font-bold leading-normal mt-1 min-h-[36px]">
                      {pkg.description}
                    </p>
                  </div>
                  <div className="py-2.5 border-y border-teal-100 font-medium">
                    <span className="text-[10px] text-teal-605 text-teal-600 font-extrabold block uppercase tracking-wider">
                      Uang Langganan Konten
                    </span>
                    <span className="text-2xl font-black text-teal-950 font-mono">
                      Rp{pkg.price.toLocaleString("id-ID")} <span className="text-xs text-teal-605 text-teal-600 font-sans font-normal">/ Bln</span>
                    </span>
                  </div>
                  <ul className="space-y-2 text-xs text-slate-655 text-left">
                    {pkg.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                        <span className="font-semibold">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-6">
                  <button
                    onClick={() => onPickPackage("sosmed", pkg.name, pkg.price)}
                    className={`w-full py-3.5 rounded-xl font-black text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-sm ${
                      isBest
                        ? "bg-teal-600 hover:bg-teal-700 text-white font-black"
                        : "bg-white border-2 border-teal-200 hover:bg-teal-50 text-teal-850 font-bold"
                    }`}
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>Pilih Paket {pkg.name}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <ScarcityTimer message="⚠️ Penawaran Terbatas: Kuota Manajemen Konten Brand Baru Dibuka Bulan Ini Tersisa:" />
    </div>
  );
}

// 5. PORTOFOLIO SCREEN
export function PortofolioView({ onNavigate }: { onNavigate: (view: string) => void }) {
  const [activeTab, setActiveTab] = useState<"all" | "web" | "design">("all");
  const [isMuted, setIsMuted] = useState(true);

  const filteredPortfolio = listPortfolio.filter((port) => {
    if (activeTab === "all") return true;
    if (activeTab === "web") return port.tags.includes("Responsive Web");
    if (activeTab === "design") return port.tags.includes("Affiliate System") || port.tags.includes("Dashboard");
    return true;
  });

  return (
    <div className="space-y-12 scroll-fade pb-16 text-left">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="px-3.5 py-1 bg-teal-50 text-teal-700 rounded-full text-[10px] font-bold uppercase tracking-wider border border-teal-150">
          Karya Nyata Klien
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-teal-950 tracking-tight">
          Portofolio Hasil Kerja Premium Kami
        </h1>
        <p className="text-slate-655 text-xs sm:text-sm leading-relaxed max-w-xl mx-auto font-medium">
          Kami bangga mempersiapkan infrastruktur digital handal demi mendukung perluasan skala usaha klien kami hingga melaju otomatis tanpa kendala sistem.
        </p>
      </div>

      {/* Tabs Menu */}
      <div className="flex justify-center gap-2 border-b border-slate-100 pb-2">
        <button
          onClick={() => setActiveTab("all")}
          className={`px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
            activeTab === "all" ? "bg-teal-600 text-white font-black shadow-sm" : "text-teal-800 hover:bg-slate-50"
          }`}
        >
          Semua Proyek ({listPortfolio.length + 1})
        </button>
        <button
          onClick={() => setActiveTab("web")}
          className={`px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
            activeTab === "web" ? "bg-teal-600 text-white font-black shadow-sm" : "text-teal-800 hover:bg-slate-50"
          }`}
        >
          Responsive Landing Pages
        </button>
        <button
          onClick={() => setActiveTab("design")}
          className={`px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
            activeTab === "design" ? "bg-teal-600 text-white font-black shadow-sm" : "text-teal-800 hover:bg-slate-50"
          }`}
        >
          Sistem Member Area
        </button>
      </div>

      {/* Portfolio Grid List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-3 perspective-1000">
        {filteredPortfolio.map((port) => (
          <motion.div
            key={port.id}
            initial={{ opacity: 0, y: 35, rotateX: 5, rotateY: -1, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0, rotateY: 0, scale: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white border border-teal-100 rounded-3xl overflow-hidden shadow-sm flex flex-col justify-between hover:border-teal-300 hover:shadow-lg transition-all duration-300 transform-3d hover-3d-card"
          >
            <div>
              {/* Graphic Header Block representing the screen design with real generated image or premium video */}
              <div className="aspect-video relative overflow-hidden flex flex-col justify-between bg-slate-900 text-white">
                {port.youtubeId ? (
                  <div className="absolute inset-0 w-full h-full z-10 flex flex-col">
                    {/* Simulated Browser Chrome header inside portfolio card to make it look native */}
                    <div className="bg-slate-800 text-slate-300 text-[10px] px-3 py-1 flex items-center justify-between border-b border-slate-700/50 select-none shrink-0">
                      <div className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-400"></span>
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                      </div>
                      <span className="font-mono text-[8px] text-slate-400 font-bold bg-slate-950/40 px-2 py-0.5 rounded border border-slate-700/10">
                        {port.url ? port.url.replace("https://", "") : "marfly.id"} / live-preview
                      </span>
                      <div className="w-4"></div>
                    </div>
                    <div className="flex-1 relative w-full h-full bg-black">
                      <iframe
                        src={`https://www.youtube.com/embed/${port.youtubeId}?autoplay=1&mute=1&loop=1&playlist=${port.youtubeId}&controls=1&rel=0&modestbranding=1`}
                        title={port.title}
                        className="absolute inset-0 w-full h-full border-0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                      />
                    </div>
                  </div>
                ) : port.isVideoPortfolio ? (
                  <div className="absolute inset-0 w-full h-full">
                    <video
                      src={port.videoUrl}
                      className="w-full h-full object-cover"
                      autoPlay
                      loop
                      muted={isMuted}
                      playsInline
                    />
                    {/* Speaker volume toggle button overlay */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        e.preventDefault();
                        setIsMuted(!isMuted);
                      }}
                      className="absolute bottom-16 right-4 z-40 w-8 h-8 rounded-full bg-black/60 hover:bg-teal-600 backdrop-blur-md border border-white/20 flex items-center justify-center text-white cursor-pointer transition-all hover:scale-110 shadow-lg"
                      title={isMuted ? "Aktifkan suara video" : "Bisukan suara video"}
                    >
                      {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    </button>
                  </div>
                ) : port.imgSrc ? (
                  <img
                    src={port.imgSrc}
                    alt={port.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-tr from-slate-950 to-teal-900 opacity-30"></div>
                )}
                {/* Overlay gradient to keep text readable */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent z-10 pointer-events-none"></div>
                
                <div className="flex justify-between items-center z-20 p-4">
                  <span className="px-2.5 py-0.5 bg-black/60 backdrop-blur-md rounded-full text-[9px] font-black uppercase tracking-wider border border-white/20">
                    {port.title}
                  </span>
                  <span className="text-[9px] font-mono text-teal-400 font-bold bg-black/60 px-1.5 py-0.5 rounded backdrop-blur border border-teal-550/20">Produk Live Klien</span>
                </div>
                <div className="space-y-0.5 relative z-20 mt-auto p-4">
                  <p className="text-base font-black tracking-tight text-white">{port.subtitle}</p>
                  <p className="text-[10px] text-teal-200 font-semibold font-sans">Domain terindex SEO, mobile-friendly optimasi</p>
                </div>
              </div>

              <div className="p-6 space-y-4 text-left">
                <div className="flex flex-wrap gap-1.5">
                  {port.tags.map((tg, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-0.5 bg-teal-50 text-teal-750 border border-teal-150 rounded-md text-[9px] font-black uppercase tracking-wider shadow-xs"
                    >
                      {tg}
                    </span>
                  ))}
                </div>
                <p className="text-slate-655 text-xs sm:text-sm font-semibold leading-relaxed">
                  {port.description}
                </p>
              </div>
            </div>

            <div className="px-6 pb-6 pt-2 flex flex-col sm:flex-row gap-3">
              {port.id === "port-marfly-id" ? (
                <>
                  <a
                    href="https://member.marfly.id"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center py-2.5 px-3 bg-[#0d9488] hover:bg-[#0f766e] text-white rounded-xl font-bold text-[11px] sm:text-xs transition-all flex items-center justify-center gap-1.5 shadow-sm hover:scale-[1.02]"
                  >
                    <span>Uji Portal Live member.marfly.id</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-white" />
                  </a>
                  <a
                    href="https://marfly.id/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center py-2.5 px-3 bg-slate-50 hover:bg-slate-100 text-slate-800 rounded-xl font-semibold text-[11px] sm:text-xs transition-all flex items-center justify-center gap-1.5 border border-slate-200 hover:scale-[1.02]"
                  >
                    <span>Buka Toko marfly.id</span>
                    <Globe className="w-3.5 h-3.5 text-slate-500" />
                  </a>
                </>
              ) : (
                <a
                  href={port.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center py-2.5 px-4 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-black text-xs transition-all flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <span>Buka Integrasi Website Live</span>
                  <ArrowUpRight className="w-4 h-4 text-white" />
                </a>
              )}
            </div>
          </motion.div>
        ))}

        {/* Special Instagram block matching filters */}
        {(activeTab === "all" || activeTab === "design") && (
          <motion.div
            initial={{ opacity: 0, y: 35, rotateX: 5, rotateY: -1, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0, rotateY: 0, scale: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white border border-teal-100 rounded-3xl overflow-hidden shadow-sm flex flex-col justify-between hover:border-teal-300 hover:shadow-lg transition-all duration-300 transform-3d hover-3d-card"
          >
            <div>
              <div className="aspect-video relative overflow-hidden flex flex-col justify-between bg-slate-900 text-white">
                <img
                  src={instagramFeedPortfolio.imgSrc}
                  alt="Creative Agency Instagram Feed Portfolio"
                  className="absolute inset-0 w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                {/* Overlay gradient to keep text readable */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent z-10 pointer-events-none"></div>
                
                <div className="flex justify-between items-center z-20 p-4">
                  <span className="px-2.5 py-0.5 bg-black/60 backdrop-blur-md rounded-full text-[9px] font-black uppercase tracking-wider border border-white/20">
                    Instagram Feed Portfolio
                  </span>
                  <Instagram className="w-4 h-4 text-teal-400 bg-black/60 p-0.5 rounded" />
                </div>
                <div className="space-y-0.5 relative z-20 mt-auto p-4">
                  <p className="text-base font-black tracking-tight text-white">Visual Identity Grid & Edu Content</p>
                  <p className="text-[10px] text-teal-205 font-semibold font-sans">Desain grafis high-fidelity, peningkatan brand authority</p>
                </div>
              </div>

              <div className="p-6 space-y-4 text-left">
                <div className="flex flex-wrap gap-1.5">
                  <span className="px-2.5 py-0.5 bg-teal-50 text-teal-700 border border-teal-150 rounded-md text-[9px] font-black uppercase tracking-wider shadow-xs">
                    Creative Design
                  </span>
                  <span className="px-2.5 py-0.5 bg-teal-50 text-teal-700 border border-teal-150 rounded-md text-[9px] font-black uppercase tracking-wider shadow-xs">
                    Copywriting Edu
                  </span>
                </div>
                <p className="text-slate-655 text-xs sm:text-sm font-semibold leading-relaxed">
                  Contoh layout mockup kiriman Instagram feed yang kami rancang kustom untuk menonjolkan marwah keunikan value produk klien (KBLI, Branding, dan NIB).
                </p>
              </div>
            </div>

            <div className="px-6 pb-6 pt-2 flex flex-col sm:flex-row gap-3">
              <a
                href={instagramFeedPortfolio.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 text-center py-2.5 px-4 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-black text-xs transition-all flex items-center justify-center gap-1.5 shadow-sm"
              >
                <span>Lihat Portofolio Feed Asli</span>
                <ArrowUpRight className="w-4 h-4 text-white" />
              </a>
            </div>
          </motion.div>
        )}
      </div>

      {/* Testimonials Review Feed */}
      <div className="space-y-6 pt-8">
        <h3 className="text-xl font-black text-teal-950 text-center">Apa Kata Klien Loyal Kami?</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {listTestimonial.map((test, idx) => (
            <div key={idx} className="bg-white border border-teal-100 p-5 rounded-2xl space-y-4 text-left flex flex-col justify-between shadow-xs hover:border-teal-300 hover:shadow-md transition-all duration-300">
              <div className="space-y-2">
                <div className="flex items-center gap-0.5 text-amber-500 text-xs">
                  {Array.from({ length: test.stars }).map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-slate-600 italic font-semibold leading-relaxed">
                  "{test.text}"
                </p>
              </div>
              <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                <div className="w-7 h-7 rounded-lg bg-teal-50 text-teal-700 font-extrabold text-xs flex items-center justify-center border border-teal-150">
                  {test.initial}
                </div>
                <div>
                  <h5 className="text-xs font-bold text-slate-900">{test.name}</h5>
                  <p className="text-[10px] text-teal-650 text-teal-600 font-semibold">{test.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// 6. FAQ SCREEN
export function FAQView() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12 scroll-fade pb-16 text-left">
      <div className="text-center space-y-4">
        <span className="px-3.5 py-1 bg-teal-50 text-teal-700 rounded-full text-[10px] font-bold uppercase tracking-wider border border-teal-150">
          Tanya Jawab
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-teal-955 text-teal-950 tracking-tight font-sans"> Pertanyaan yang Sering Diajukan</h1>
        <p className="text-slate-650 text-xs sm:text-sm leading-relaxed max-w-xl mx-auto text-center font-medium">
          Kumpulan rincian informasi umum seputar alur kerja pengurusan berkas legalitas, penataan media, dan pengerjaan koding di Sketsa Group.
        </p>
      </div>

      <div className="space-y-4">
        {listFAQ.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={idx} className="border border-teal-100 rounded-2xl overflow-hidden bg-white shadow-xs">
              <button
                onClick={() => toggleFAQ(idx)}
                className="w-full text-left px-5 py-4 hover:bg-teal-50/40 flex justify-between items-center font-bold text-teal-900 text-sm sm:text-base cursor-pointer"
              >
                <span>{faq.question}</span>
                <ChevronDown className={`w-5 h-5 text-teal-600 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
              </button>
              {isOpen && (
                <div className="px-5 py-4 border-t border-slate-100 text-xs sm:text-sm text-slate-700 leading-relaxed bg-slate-50/50 font-medium">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Embedded Video Demo Section for Trust requested by user */}
      <div className="bg-gradient-to-br from-teal-50/50 via-white to-teal-50/30 rounded-3xl p-6 sm:p-8 space-y-4 border border-teal-150 text-left shadow-xs">
        <h3 className="text-lg font-black flex items-center gap-2 text-teal-950 font-sans">
          <PlayCircle className="w-5 h-5 text-teal-600" />
          <span>Video Presentasi Demo Member Area member.marfly.id</span>
        </h3>
        <p className="text-xs text-slate-600 font-semibold leading-relaxed">
          Simak fungsionalitas murni sistem registrasi reseller otomatis kami! Di bawah ini adalah video visual demonstrasi bagaimana calon pembeli didorong melalui copywriting, melakukan pembayaran uang kemitraan Rp99.000, menerima status kuitansi instan berkat simulator webhook auto-pembayaran, dan langsung diberikan hak download katalog serta generator link rujukan pribadi.
        </p>
        
        {/* Custom Video Player Container mimicking high-fidelity streaming interface */}
        <div className="relative aspect-video rounded-2xl bg-[#020505] border border-slate-200 overflow-hidden flex flex-col justify-center items-center shadow-inner group">
          <div className="absolute inset-x-0 top-0 bg-gradient-to-b from-black/60 to-transparent p-4 flex justify-between items-center z-10">
            <span className="text-[10px] uppercase font-black tracking-widest text-teal-400">Demo Member Area Autopilot</span>
            <span className="text-[10px] font-mono text-slate-400 font-bold">INV-6285-DEMO.MP4</span>
          </div>

          <video
            className="w-full h-full object-cover opacity-60"
            controls
            poster="https://images.unsplash.com/photo-1542744094-3a31f103e35f?q=80&w=1469&auto=format&fit=crop"
            referrerPolicy="no-referrer"
          >
            {/* Fallback to simulated media preview in sandboxed frame if file doesn't load */}
            <source src="/assets/demo.mp4" type="video/mp4" />
            Browser Anda tidak mendukung tag video. Bagaimanapun sistem kami siap meluncurkan server video CDN streaming berkapasitas ultra-ringan Anda.
          </video>

          {/* Dynamic Play overlays overlay and interaction buttons */}
          <div className="absolute inset-0 flex flex-col justify-center items-center pointer-events-none group-hover:scale-105 transition-all">
            <PlayCircle className="w-14 h-14 text-teal-400 bg-black/40 rounded-full cursor-pointer pointer-events-auto shadow-lg animate-pulse" />
            <span className="text-[10.5px] font-extrabold text-teal-300 uppercase tracking-widest mt-2 bg-black/90 py-1.5 px-3.5 rounded-full pointer-events-auto border border-teal-500/20">
              Simak Aliran Checkout Otomatis
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// 3.5 JASA PENERBITAN ISO SCREEN (REBRANDED WITH SKETSA GROUP)
export function JasaIsoView({
  onNavigate,
  onPickPackage
}: {
  onNavigate: (view: string) => void;
  onPickPackage: (service: "website" | "legalitas" | "sosmed" | "iso", pkgName: string, price: number) => void;
}) {
  return (
    <div className="space-y-12 scroll-fade pb-16 text-left">
      {/* Intro Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="px-3.5 py-1 bg-gradient-to-r from-teal-50 to-emerald-50 text-[#0d9488] rounded-full text-[10px] font-black uppercase tracking-widest border border-teal-150 shadow-xs inline-block">
          Sertifikasi ISO Internasional Terakreditasi UAF-IAF
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-teal-950 tracking-tight leading-tight">
          Menangkan Tender & Tembus Pasar Global Dalam 5-14 Hari Kerja
        </h1>
        <p className="text-slate-600 text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto font-semibold">
          Kritikal bagi kredibilitas bisnis Anda. Sertifikat ISO terverifikasi resmi di platform <span className="text-teal-700 font-extrabold">IAF CertSearch</span> dan database UAF USA membantu bisnis Anda dipercaya oleh BUMN, korporasi nasional, & pembeli multinasional.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2 text-[10px] font-extrabold tracking-wide uppercase text-teal-800">
          <span className="px-3 py-1.5 bg-slate-100 rounded-lg">🛡️ Akreditasi UAF-IAF</span>
          <span className="px-3 py-1.5 bg-slate-100 rounded-lg">🌍 Diakui 100+ Negara</span>
          <span className="px-3 py-1.5 bg-slate-100 rounded-lg">⚡ Fast Track 5–14 Hari</span>
          <span className="px-3 py-1.5 bg-slate-100 rounded-lg">🔍 Verifikasi QR Code</span>
        </div>
      </div>

      {/* Tantangan Bisnis Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-slate-900 text-white rounded-3xl p-6 sm:p-10 relative overflow-hidden shadow-xl">
        <div className="absolute inset-0 bg-[radial-gradient(#14a393_1.2px,transparent_1.2px)] [background-size:24px_24px] opacity-10"></div>
        <div className="lg:col-span-5 space-y-4 relative z-10 text-left">
          <span className="text-rose-400 font-black uppercase text-[10px] tracking-widest">Tantangan Bisnis</span>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight leading-snug">
            Tanpa ISO, Bisnis Anda Rentan Kehilangan Peluang Strategis
          </h2>
          <p className="text-slate-350 text-xs leading-relaxed font-semibold">
            Perusahaan tanpa sertifikasi ISO menghadapi hambatan nyata yang mengancam kredibilitas, kepatuhan, dan keberlangsungan pertumbuhan bisnis secara masif.
          </p>
          <div className="pt-2">
            <a
              href="https://wa.me/6285878617085"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 bg-[#0d9488] hover:bg-[#0f766e] text-white rounded-xl text-xs font-black tracking-wide inline-flex items-center gap-2 transition-all shadow-md hover:scale-[1.02]"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Tanya Solusi ISO Sekarang</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 relative z-10">
          <div className="p-5 bg-slate-800/80 border border-slate-700 rounded-2xl space-y-2">
            <h4 className="font-extrabold text-sm text-rose-400">🚨 Gagal Tender BUMN & Swasta</h4>
            <p className="text-[11px] text-slate-300 leading-relaxed font-semibold">
              Sertifikat ISO adalah prasyarat wajib kualifikasi administrasi tender. Tanpa sertifikasi ini, perusahaan Anda otomatis gugur sebelum tahap evaluasi teknis dimulai.
            </p>
          </div>
          <div className="p-5 bg-slate-800/80 border border-slate-700 rounded-2xl space-y-2">
            <h4 className="font-extrabold text-sm text-rose-400">❌ Ditolak Vendor Assessment</h4>
            <p className="text-[11px] text-slate-300 leading-relaxed font-semibold">
              Perusahaan multinasional dan BUMN mensyaratkan standarisasi ISO dalam matriks vendor assessment. Tanpa itu, Anda tidak akan masuk daftar pemasok resmi mereka.
            </p>
          </div>
          <div className="p-5 bg-slate-800/80 border border-slate-700 rounded-2xl space-y-2">
            <h4 className="font-extrabold text-sm text-rose-400">✈️ Pasar Global Terhambat</h4>
            <p className="text-[11px] text-slate-300 leading-relaxed font-semibold">
              Pasar ekspor internasional mensyaratkan rekognisi standarisasi ISO sebagai bukti resmi kepatuhan kualitas global perusahaan Anda.
            </p>
          </div>
          <div className="p-5 bg-slate-800/80 border border-slate-700 rounded-2xl space-y-2">
            <h4 className="font-extrabold text-sm text-rose-400">⚖️ Risiko Regulasi & Reputasi</h4>
            <p className="text-[11px] text-slate-300 leading-relaxed font-semibold">
              Pelanggaran operasional dapat berakhir pada sanksi regulatif, denda berat, and rusaknya nama baik perusahaan yang sangat sulit dipulihkan kembali.
            </p>
          </div>
        </div>
      </div>

      {/* 7 ISO Standards We Support */}
      <div className="space-y-6 pt-4 text-center">
        <div className="max-w-xl mx-auto space-y-2">
          <h2 className="text-2xl font-black text-teal-950">Layanan Penerbitan 7 Standar ISO Utama</h2>
          <p className="text-slate-500 text-xs font-semibold leading-relaxed">
            Penuhi seluruh kepatuhan audit standar organisasi internasional sesuai sektor industri Anda bersama kemitraan terpercaya dari Sketsa Group.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
          {/* ISO 9001 */}
          <div className="bg-white border border-teal-100 p-5 rounded-2xl shadow-xs space-y-3 hover:border-teal-300 hover:shadow-sm transition-all">
            <span className="px-2.5 py-0.5 bg-teal-50 text-teal-700 rounded-md text-[10px] font-black font-mono">QM</span>
            <h3 className="font-extrabold text-teal-900 text-sm">ISO 9001:2015 — Sistem Manajemen Mutu</h3>
            <p className="text-slate-600 text-xs font-semibold leading-relaxed">
              Meningkatkan kepuasan pelanggan secara masif melalui efisiensi operasional terarah. Terutama pas untuk industri manufaktur, konstruksi, logistik, jasa, dan distribusi.
            </p>
          </div>

          {/* ISO 14001 */}
          <div className="bg-white border border-teal-100 p-5 rounded-2xl shadow-xs space-y-3 hover:border-teal-300 hover:shadow-sm transition-all">
            <span className="px-2.5 py-0.5 bg-emerald-50 text-emerald-700 rounded-md text-[10px] font-black font-mono">EMS</span>
            <h3 className="font-extrabold text-teal-900 text-sm">ISO 14001:2015 — Sistem Manajemen Lingkungan</h3>
            <p className="text-slate-600 text-xs font-semibold leading-relaxed">
              Memitigasi dampak lingkungan dan kepatuhan penuh terhadap regulasi hijau nasional. Wajib bagi industri energi, konstruksi, pertambangan, & manufaktur berkelanjutan.
            </p>
          </div>

          {/* ISO 45001 */}
          <div className="bg-white border border-teal-100 p-5 rounded-2xl shadow-xs space-y-3 hover:border-teal-300 hover:shadow-sm transition-all">
            <span className="px-2.5 py-0.5 bg-rose-50 text-rose-700 rounded-md text-[10px] font-black font-mono">OHSAS</span>
            <h3 className="font-extrabold text-teal-900 text-sm">ISO 45001:2018 — Kesehatan & Keselamatan Kerja</h3>
            <p className="text-slate-600 text-xs font-semibold leading-relaxed">
              Meminimalkan risiko kecelakaan kerja & mendongkrak produktivitas sdm. Sempurna untuk sektor konstruksi bangunan, manufaktur, logistik industri berat, serta migas.
            </p>
          </div>

          {/* ISO 22000 */}
          <div className="bg-white border border-teal-100 p-5 rounded-2xl shadow-xs space-y-3 hover:border-teal-300 hover:shadow-sm transition-all">
            <span className="px-2.5 py-0.5 bg-amber-50 text-amber-700 rounded-md text-[10px] font-black font-mono">FSMS</span>
            <h3 className="font-extrabold text-teal-900 text-sm">ISO 22000:2018 — Keamanan Pangan</h3>
            <p className="text-slate-600 text-xs font-semibold leading-relaxed">
              Menyusun kredibilitas kendali rantai makanan hulu hingga ke hilir. Diperuntukkan secara wajib bagi bisnis F&B, restoran kelas dunia, dan distributor bahan pangan.
            </p>
          </div>

          {/* ISO 27001 */}
          <div className="bg-white border border-teal-100 p-5 rounded-2xl shadow-xs space-y-3 hover:border-teal-300 hover:shadow-sm transition-all">
            <span className="px-2.5 py-0.5 bg-blue-50 text-blue-700 rounded-md text-[10px] font-black font-mono">ISMS</span>
            <h3 className="font-extrabold text-teal-900 text-sm">ISO 27001:2022 — Keamanan Informasi</h3>
            <p className="text-slate-600 text-xs font-semibold leading-relaxed">
              Proteksi enkripsi mutlak atas kebocoran data and sistem pertahanan informasi digital. Krusial bagi industri fintech, perbankan, IT pengembang, dan healthcare.
            </p>
          </div>

          {/* ISO 37001 */}
          <div className="bg-white border border-teal-100 p-5 rounded-2xl shadow-xs space-y-3 hover:border-teal-300 hover:shadow-sm transition-all">
            <span className="px-2.5 py-0.5 bg-purple-50 text-purple-700 rounded-md text-[10px] font-black font-mono">ABMS</span>
            <h3 className="font-extrabold text-teal-900 text-sm">ISO 37001:2016 — Anti Penyuapan & Korupsi</h3>
            <p className="text-slate-600 text-xs font-semibold leading-relaxed">
              Merancang tata kelola bisnis bersih bebas gratifikasi ilegal. Meningkatkan reputasi ketaatan korporasi secara drastis di mata instansi regulator dan mitra strategis.
            </p>
          </div>
        </div>
      </div>

      {/* 4 Steps Certification Stage (From PDF) */}
      <div className="bg-gradient-to-br from-teal-50/70 via-white to-teal-50/50 border border-teal-150 p-6 sm:p-10 rounded-2xl shadow-sm text-left relative overflow-hidden">
        <div className="max-w-4xl space-y-4">
          <span className="px-3 py-1 bg-teal-50 border border-teal-150 text-teal-700 rounded-full text-[10px] font-bold uppercase tracking-wider">
            Selesai Dalam 5-14 Hari Kerja
          </span>
          <h3 className="text-2xl font-black text-teal-950 tracking-tight leading-normal">
            Alur Sertifikasi Terstruktur Melalui Jalur Akselerasi (Fast Track)
          </h3>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-semibold">
            Semua tahapan evaluasi ditangani tuntas oleh tim auditor & konsultan profesional tersertifikasi dari kami untuk memastikan kelulusan optimal bisnis Anda.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 pt-4 text-center">
            <div className="p-4 bg-white border border-teal-100 rounded-xl space-y-1.5 shadow-xs relative">
              <span className="w-6 h-6 rounded-full bg-teal-600 text-white font-extrabold text-xs flex items-center justify-center mx-auto">1</span>
              <h5 className="font-extrabold text-xs text-teal-900">Gap Assessment</h5>
              <p className="text-[10px] text-slate-500 font-medium">Analisis awal kesenjangan prosedur.</p>
            </div>
            <div className="p-4 bg-white border border-teal-100 rounded-xl space-y-1.5 shadow-xs relative">
              <span className="w-6 h-6 rounded-full bg-teal-600 text-white font-extrabold text-xs flex items-center justify-center mx-auto">2</span>
              <h5 className="font-extrabold text-xs text-teal-900">Pra Audit</h5>
              <p className="text-[10px] text-slate-500 font-medium">Simulasi pengujian & koreksi berkas.</p>
            </div>
            <div className="p-4 bg-white border border-teal-100 rounded-xl space-y-1.5 shadow-xs relative">
              <span className="w-6 h-6 rounded-full bg-teal-600 text-white font-extrabold text-xs flex items-center justify-center mx-auto">3</span>
              <h5 className="font-extrabold text-xs text-teal-900">Audit Stage 1</h5>
              <p className="text-[10px] text-slate-500 font-medium">Ujicoba ketaatan kepatuhan dokumen.</p>
            </div>
            <div className="p-4 bg-white border border-teal-100 rounded-xl space-y-1.5 shadow-xs relative">
              <span className="w-6 h-6 rounded-full bg-teal-600 text-white font-extrabold text-xs flex items-center justify-center mx-auto">4</span>
              <h5 className="font-extrabold text-xs text-teal-900">Audit Stage 2</h5>
              <p className="text-[10px] text-slate-500 font-medium">Pemeriksaan final & penerbitan sertifikat.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Pricing packages for ISO */}
      <div className="space-y-8 pt-4">
        <h2 className="text-2xl font-black text-teal-950 text-center">Investasi Resmi Penerbitan ISO - Sketsa Group</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {isoPackages.map((pkg) => {
            const isBest = pkg.badge === "Paling Populer";
            return (
              <div
                key={pkg.id}
                className={`bg-white border rounded-2xl p-6 shadow-sm flex flex-col justify-between relative transition-all duration-300 hover:scale-[1.015] ${
                  isBest 
                    ? "border-2 border-teal-600 ring-4 ring-teal-600/5 shadow-md shadow-teal-600/10 hover:ring-8 hover:ring-teal-100/50" 
                    : "border-teal-250 hover:border-teal-300 hover:ring-8 hover:ring-teal-100/40"
                }`}
              >
                {pkg.badge && (
                  <span className="absolute -top-3.5 left-1/2 transform -translate-x-1/2 px-4 py-1.5 bg-teal-600 text-white font-extrabold text-[9px] tracking-widest rounded-full shadow-sm uppercase">
                    {pkg.badge}
                  </span>
                )}
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-black text-teal-900">{pkg.name}</h3>
                    <p className="text-teal-750 text-[11px] font-bold leading-normal mt-1 min-h-[36px]">
                      {pkg.description}
                    </p>
                  </div>
                  <div className="py-2.5 border-y border-teal-100">
                    <span className="text-[10px] text-teal-600 font-extrabold block uppercase tracking-wider">
                      Investasi Mulai Berkas Lengkap
                    </span>
                    <span className="text-2xl font-black text-teal-950 font-mono">
                      Rp{pkg.price.toLocaleString("id-ID")}
                    </span>
                  </div>
                  <ul className="space-y-2 text-xs text-slate-650 text-left">
                    {pkg.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                        <span className="font-semibold">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-6">
                  <button
                    onClick={() => onPickPackage("iso", pkg.name, pkg.price)}
                    className={`w-full py-3.5 rounded-xl font-black text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-sm ${
                      isBest
                        ? "bg-teal-600 hover:bg-teal-700 text-white animate-pulse"
                        : "bg-white border-2 border-teal-200 hover:bg-teal-50 text-teal-850"
                    }`}
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>Pilih Paket {pkg.name}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

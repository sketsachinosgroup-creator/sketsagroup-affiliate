import { Mail, Instagram, MessageSquare, Layers, ShieldAlert, FileLock } from "lucide-react";

interface FooterProps {
  onNavigate: (view: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white text-slate-600 py-12 border-t border-teal-100/60 relative z-10 w-full animate-fade-in shadow-inner">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10 border-b border-slate-100">
          
          {/* Brand Profile */}
          <div className="lg:col-span-5 space-y-4">
            <button
              onClick={() => onNavigate("home")}
              className="flex items-center space-x-3 text-left cursor-pointer"
            >
              <div className="w-9 h-9 bg-gradient-to-tr from-teal-600 to-teal-500 rounded-lg flex items-center justify-center text-white font-extrabold text-lg">
                <Layers className="w-5 h-5 text-white font-black" />
              </div>
              <span className="font-black text-lg text-teal-900 tracking-tight">
                SKETSA <span className="text-teal-650">GROUP</span>
              </span>
            </button>
            <p className="text-xs leading-relaxed text-slate-500 max-w-sm font-medium">
              Digital & Creative Agency — One-Stop Solution premium untuk pengurusan legalitas perizinan hukum, digitalisasi sistem bisnis mandiri, hingga pengelolaan akun media sosial.
            </p>
            <div className="flex items-center space-x-2.5 pt-1.5">
              <a
                href="https://www.instagram.com/sketsachinos/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-slate-50 border border-teal-100 hover:bg-teal-600 hover:text-white transition-all flex items-center justify-center text-[#2ea09c]"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/6285878617085"
                target="_blank"
                className="w-8 h-8 rounded-full bg-slate-50 border border-teal-100 hover:bg-teal-600 hover:text-white transition-all flex items-center justify-center text-[#2ea09c]"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Fast Navigation */}
          <div className="lg:col-span-3 space-y-3.5">
            <h4 className="text-teal-750 font-bold text-[10px] uppercase tracking-widest">
              Daftar Layanan Utama
            </h4>
            <ul className="space-y-2.5 text-xs font-semibold">
              <li>
                <button
                  onClick={() => onNavigate("website")}
                  className="hover:text-teal-600 transition-colors text-left block text-slate-500 hover:underline cursor-pointer"
                >
                  Jasa Website Premium Responsif
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate("legalitas")}
                  className="hover:text-teal-600 transition-colors text-left block text-slate-500 hover:underline cursor-pointer"
                >
                  Jasa Legalitas & NIB Berusaha Resmi
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate("sosmed")}
                  className="hover:text-teal-600 transition-colors text-left block text-slate-500 hover:underline cursor-pointer"
                >
                  Kelola Konten & Manajemen Sosmed
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate("portfolio")}
                  className="hover:text-teal-600 transition-colors text-left block text-slate-500 hover:underline cursor-pointer"
                >
                  Karya Portofolio & Bukti Testimoni
                </button>
              </li>
            </ul>
          </div>

          {/* Communication Info */}
          <div className="lg:col-span-4 space-y-3.5">
            <h4 className="text-teal-750 font-bold text-[10px] uppercase tracking-widest">
              Komunikasi & Dukungan Resmi
            </h4>
            <p className="text-xs leading-relaxed text-teal-800 font-medium select-none">
              Kami melayani para wiraswasta, content creator, dan startup nasional di seluruh pelosok Indonesia secara digital dan amanah dari jarak jauh.
            </p>
            <div className="text-xs font-bold text-teal-800 flex items-center gap-2">
              <Mail className="w-4 h-4 text-teal-605 shrink-0" />
              <a href="mailto:info@sketsagroup.id" className="hover:text-teal-600 transition-colors text-teal-700">
                info@sketsagroup.id
              </a>
            </div>
          </div>
        </div>

        {/* Legals */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-slate-500 text-[11px] text-center sm:text-left">
          <p>&copy; {currentYear} SKETSA GROUP. Hak Cipta Dilindungi Undang-Undang.</p>
          <div className="flex space-x-4 font-semibold text-xs">
            <button
              onClick={() => onNavigate("home")}
              className="hover:underline hover:text-slate-400 flex items-center gap-1 cursor-pointer"
            >
              <ShieldAlert className="w-3.5 h-3.5 text-teal-600" />
              <span>Kebijakan Privasi</span>
            </button>
            <button
              onClick={() => onNavigate("home")}
              className="hover:underline hover:text-slate-400 flex items-center gap-1 cursor-pointer"
            >
              <FileLock className="w-3.5 h-3.5 text-teal-600" />
              <span>Syarat & Ketentuan</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

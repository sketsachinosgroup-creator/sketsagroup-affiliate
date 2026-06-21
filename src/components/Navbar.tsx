import { useState, useEffect } from "react";
import { User as LucideUser, Menu, X, LogIn, ExternalLink, RefreshCw, Layers, MessageCircle, Zap } from "lucide-react";
import { User } from "../types";

interface NavbarProps {
  user: User | null;
  activeView: string;
  onNavigate: (view: string) => void;
  onLogout: () => void;
  isAdminView: boolean;
  setIsAdminView: (isAdmin: boolean) => void;
}

export default function Navbar({
  user,
  activeView,
  onNavigate,
  onLogout,
  isAdminView,
  setIsAdminView
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 35) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (view: string) => {
    onNavigate(view);
    setIsOpen(false);
  };

  const menuItems = [
    { label: "Beranda", view: "home" },
    { label: "Jasa Website", view: "website" },
    { label: "Legalitas Bisnis", view: "legalitas" },
    { label: "Penerbitan ISO", view: "iso" },
    { label: "Konten & Sosmed", view: "sosmed" },
    { label: "Portofolio", view: "portfolio" },
    { label: "FAQ", view: "faq" }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 w-full px-4 sm:px-6 lg:px-8 pt-4">
      <nav
        className="max-w-7xl mx-auto px-5 py-3 rounded-2xl flex items-center justify-between border transition-all duration-300 bg-white/95 backdrop-blur-md border-teal-100 shadow-[0_8px_30px_rgb(13,148,136,0.04)] text-slate-800"
      >
        {/* Brand Logo aligning exactly with screenshot */}
        <button
          onClick={() => handleLinkClick("home")}
          className="flex items-center space-x-3 group text-left cursor-pointer"
        >
          <div className="w-10 h-10 bg-[#0d9488] rounded-xl flex items-center justify-center text-white shadow-sm transform group-hover:scale-105 transition-all duration-300">
            <Zap className="w-5 h-5 text-white fill-white" />
          </div>
          <div>
            <div className="flex items-center">
              <span className="font-extrabold text-base tracking-normal text-slate-800">
                SKETSA <span className="text-[#0d9488]">GROUP</span>
              </span>
            </div>
            <span className="text-[8px] font-bold block tracking-[0.18em] uppercase -mt-0.5 text-slate-400">
              Creative Agency
            </span>
          </div>
        </button>

        {/* Desktop Navigation Link Toggles with screenshot tabs styling */}
        <div className="hidden lg:flex items-center space-x-1">
          {menuItems.map((item) => {
            const isActive = activeView === item.view;
            return (
              <button
                key={item.view}
                onClick={() => handleLinkClick(item.view)}
                className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "bg-[#ccfbf1] text-[#0f766e] font-black"
                    : "text-slate-600 hover:text-[#0f766e] hover:bg-teal-50/50"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Action Controls matching exactly the solid teal Konsultasi button in screenshot */}
        <div className="hidden lg:flex items-center space-x-3">
          <a
            href="https://wa.me/6285878617085"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 bg-[#0d9488] hover:bg-[#0f766e] text-white rounded-xl font-bold text-xs shadow-sm flex items-center gap-2 transition-all hover:scale-[1.02]"
          >
            <MessageCircle className="w-4 h-4 text-white" />
            <span>Konsultasi Gratis</span>
          </a>

          {user ? (
            <div className="flex items-center space-x-2 border-l border-slate-100 pl-3">
              {user.role === "admin" && (
                <button
                  onClick={() => setIsAdminView(!isAdminView)}
                  className={`px-2.5 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-wider flex items-center gap-1 transition-all duration-300 cursor-pointer ${
                    isAdminView
                      ? "bg-amber-50 text-amber-700 border border-amber-200"
                      : "bg-slate-100 text-slate-600 hover:bg-teal-50/50"
                  }`}
                >
                  <RefreshCw className="w-2.5 h-2.5" />
                  <span>{isAdminView ? "Admin" : "Affiliate"}</span>
                </button>
              )}
              
              <button
                onClick={() => handleLinkClick("dashboard")}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-bold border cursor-pointer transition-all ${
                  activeView === "dashboard"
                    ? "bg-[#ccfbf1] text-[#0f766e] border-[#ccfbf1]"
                    : "text-slate-600 border-slate-200 hover:bg-teal-50/20"
                }`}
              >
                Affiliate Area
              </button>
              
              <button
                onClick={onLogout}
                className="text-slate-400 hover:text-rose-600 text-xs font-bold transition-colors cursor-pointer"
              >
                Keluar
              </button>
            </div>
          ) : (
            <button
              onClick={() => handleLinkClick("dashboard")}
              className="px-3.5 py-2 bg-white hover:bg-teal-50/30 text-[#0d9488] hover:text-[#0f766e] border border-teal-200 hover:border-teal-300 rounded-xl font-bold text-xs transition-all cursor-pointer flex items-center gap-1.5 shadow-xs"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
              <span>Kemitraan Affiliate</span>
              <span className="px-1 text-[8px] font-black uppercase text-rose-600 bg-rose-50 rounded-sm leading-none py-0.5 border border-rose-200/50">
                100K
              </span>
            </button>
          )}
        </div>

        {/* Mobile Hamburger Burger menu */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-1.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/50 cursor-pointer text-slate-600 hover:bg-rose-50"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Drawer Menu Dashboard */}
      {isOpen && (
        <div className="fixed inset-x-4 top-22 z-40 lg:hidden slide-in">
          <div className="bg-white border border-teal-100 rounded-2xl p-4 shadow-2xl space-y-1.5 text-slate-800 max-h-[80vh] overflow-y-auto">
            {menuItems.map((item) => {
              const isActive = activeView === item.view;
              return (
                <button
                  key={item.view}
                  onClick={() => handleLinkClick(item.view)}
                  className={`block w-full text-left text-sm font-semibold py-2.5 px-4 rounded-xl transition-all cursor-pointer ${
                    isActive
                      ? "bg-teal-600 text-white font-black"
                      : "text-slate-700 hover:bg-teal-50/55"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            
            <div className="pt-3 border-t border-slate-100 space-y-2">
              {user ? (
                <>
                  {user.role === "admin" && (
                    <button
                      onClick={() => {
                        setIsAdminView(!isAdminView);
                        setIsOpen(false);
                      }}
                      className="w-full text-center py-2.5 bg-amber-50 text-amber-700 rounded-xl text-xs font-bold border border-amber-200 flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>{isAdminView ? "Switch ke Mode Affiliate" : "Switch ke Mode Admin"}</span>
                    </button>
                  )}
                  <button
                    onClick={() => handleLinkClick("dashboard")}
                    className="w-full text-center py-2.5 text-white bg-teal-600 hover:bg-teal-700 rounded-xl text-xs font-black shadow-md cursor-pointer"
                  >
                    Area Affiliate Saya
                  </button>
                  <button
                    onClick={() => {
                      onLogout();
                      setIsOpen(false);
                    }}
                    className="w-full py-2.5 text-center text-xs text-rose-600 hover:bg-rose-50 rounded-xl font-bold cursor-pointer transition-all"
                  >
                    Keluar Akun
                  </button>
                </>
              ) : (
                <button
                  onClick={() => {
                    handleLinkClick("dashboard");
                    setIsOpen(false);
                  }}
                  className="w-full text-center py-2.5 bg-white hover:bg-teal-50/30 text-[#0d9488] border border-teal-200 rounded-xl font-black text-xs shadow-sm flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
                  <span>Kemitraan Affiliate</span>
                  <span className="px-1 text-[8px] font-black uppercase text-rose-600 bg-rose-50 rounded-sm leading-none py-0.5 border border-rose-200/50">
                    100K
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

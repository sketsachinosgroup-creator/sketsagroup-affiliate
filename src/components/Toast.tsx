import { useState, useEffect } from "react";
import { Bell, Heart, CheckCircle2, X } from "lucide-react";

export default function Toast() {
  const [visible, setVisible] = useState(false);
  const [toastIndex, setToastIndex] = useState(0);

  const events = [
    { text: "NIB untuk CV. Sinar Terang berhasil terbit resmi! (KBLI 47711)", time: "Baru saja", type: "success" },
    { text: "Seseorang baru saja mendaftarkan Paket Member Area Autopilot!", time: "2 menit lalu", type: "alert" },
    { text: "Verifikasi dokumen PT Perseorangan milik Ibu Diana selesai diproses!", time: "5 menit lalu", type: "success" },
    { text: "Kontrak kelola bulanan Paket Sosmed Growth aktif untuk @fashionista.id", time: "11 menit lalu", type: "love" },
    { text: "Pendaftaran legalitas PT. Maju Bersama disetujui di sistem OSS Kemenkumham KBR", time: "22 menit lalu", type: "success" },
    { text: "Sistem referral link & promo komisi untuk member.marfly.id diaktifkan!", time: "1 jam lalu", type: "alert" }
  ];

  useEffect(() => {
    // Wait 4 seconds on initial load, then show toast
    const initialTimeout = setTimeout(() => {
      setVisible(true);
    }, 4500);

    return () => clearTimeout(initialTimeout);
  }, []);

  useEffect(() => {
    if (!visible) return;

    // Run custom sequence: display for 6.5 seconds, hide, wait 14 seconds, switch index and display again
    const hideTimeout = setTimeout(() => {
      setVisible(false);
      
      const nextShowTimeout = setTimeout(() => {
        setToastIndex((prev) => (prev + 1) % events.length);
        setVisible(true);
      }, 14500);
      
      return () => clearTimeout(nextShowTimeout);
    }, 6500);

    return () => clearTimeout(hideTimeout);
  }, [visible]);

  if (!visible) return null;

  const currentEvent = events[toastIndex];

  return (
    <div className="fixed bottom-6 left-6 z-50 max-w-[310px] bg-white border border-teal-200 p-3.5 sm:p-4 rounded-2xl shadow-xl shadow-teal-950/5 animate-fade-in flex items-start gap-3 text-teal-900 pr-8 ring-4 ring-teal-50/60 hover:scale-[1.02] transition-all duration-300">
      <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
        currentEvent.type === "success" 
          ? "bg-teal-50 text-teal-605 text-teal-600 border border-teal-150"
          : currentEvent.type === "love"
          ? "bg-rose-50 text-rose-600 border border-rose-150"
          : "bg-teal-50 text-teal-600 border border-teal-150"
      }`}>
        {currentEvent.type === "success" && <CheckCircle2 className="w-4.5 h-4.5" />}
        {currentEvent.type === "love" && <Heart className="w-4.5 h-4.5" />}
        {currentEvent.type === "alert" && <Bell className="w-4.5 h-4.5" />}
      </div>
      <div className="space-y-0.5 text-left flex-1">
        <p className="text-[11px] text-[#065f46] font-extrabold leading-relaxed">
          {currentEvent.text}
        </p>
        <span className="text-[9px] text-[#0d9488] block font-black uppercase tracking-wider">
          {currentEvent.time}
        </span>
      </div>
      <button 
        onClick={() => setVisible(false)}
        className="absolute top-2.5 right-2.5 text-teal-600 hover:text-teal-800 transition-colors cursor-pointer p-0.5 rounded-lg hover:bg-teal-50/50"
        aria-label="Tutup"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}

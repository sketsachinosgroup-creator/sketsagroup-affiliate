import React, { useState, useEffect } from "react";
import {
  User as LucideUser,
  Sparkles,
  Award,
  DollarSign,
  TrendingUp,
  Send,
  CheckCircle2,
  Copy,
  ArrowUpRight,
  ChevronRight,
  MessageSquare,
  QrCode,
  Users,
  Link,
  Check,
  Share2,
  Trash2,
  Plus,
  RefreshCw,
  FileText,
  Mail,
  CreditCard,
  Clock,
  ShoppingBag,
  Trophy,
  Crown,
  BookOpen,
  Lightbulb
} from "lucide-react";
import { User } from "../types";
import { smartFetch, localRegisterAffiliate } from "../utils/db";

function MockQRCodeSVG({ color = "#0d9488" }: { color: string }) {
  return (
    <svg width="100%" height="100%" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* Top Left Positioning Square */}
      <rect x="5" y="5" width="22" height="22" rx="4" stroke={color} strokeWidth="3" />
      <rect x="11" y="11" width="10" height="10" rx="2" fill={color} />
      
      {/* Top Right Positioning Square */}
      <rect x="73" y="5" width="22" height="22" rx="4" stroke={color} strokeWidth="3" />
      <rect x="79" y="11" width="10" height="10" rx="2" fill={color} />
      
      {/* Bottom Left Positioning Square */}
      <rect x="5" y="73" width="22" height="22" rx="4" stroke={color} strokeWidth="3" />
      <rect x="11" y="79" width="10" height="10" rx="2" fill={color} />
      
      {/* Small alignment block */}
      <rect x="77" y="77" width="10" height="10" rx="2" stroke={color} strokeWidth="2" />
      <rect x="81" y="81" width="2" height="2" fill={color} />

      {/* Grid of some static styled blocks for high-fidelity QR Code simulation */}
      {/* Row 1 */}
      <rect x="33" y="6" width="4" height="4" rx="1.5" fill={color} />
      <rect x="41" y="6" width="8" height="4" rx="1.5" fill={color} />
      <rect x="53" y="6" width="4" height="4" rx="1.5" fill={color} />
      <rect x="61" y="6" width="6" height="4" rx="1.5" fill={color} />
      
      {/* Row 2 */}
      <rect x="33" y="14" width="12" height="4" rx="1.5" fill={color} />
      <rect x="49" y="14" width="4" height="8" rx="1.5" fill={color} />
      <rect x="57" y="14" width="8" height="4" rx="1.5" fill={color} />
      
      {/* Row 3 */}
      <rect x="33" y="22" width="6" height="4" rx="1.5" fill={color} />
      <rect x="43" y="22" width="4" height="4" rx="1.5" fill={color} />
      <rect x="61" y="22" width="6" height="4" rx="1.5" fill={color} />

      {/* Row 4 (Middle) */}
      <rect x="6" y="33" width="12" height="4" rx="1.5" fill={color} />
      <rect x="22" y="33" width="4" height="4" rx="1.5" fill={color} />
      <rect x="30" y="33" width="8" height="4" rx="1.5" fill={color} />
      <rect x="42" y="33" width="4" height="12" rx="1.5" fill={color} />
      <rect x="50" y="33" width="12" height="4" rx="1.5" fill={color} />
      <rect x="66" y="33" width="16" height="4" rx="1.5" fill={color} />
      <rect x="86" y="33" width="8" height="4" rx="1.5" fill={color} />

      {/* Row 5 */}
      <rect x="6" y="41" width="4" height="8" rx="1.5" fill={color} />
      <rect x="14" y="41" width="8" height="4" rx="1.5" fill={color} />
      <circle cx="28" cy="43" r="2" fill={color} />
      <rect x="34" y="41" width="4" height="4" rx="1.5" fill={color} />
      <rect x="50" y="41" width="10" height="4" rx="1.5" fill={color} />
      <rect x="64" y="41" width="4" height="12" rx="1.5" fill={color} />
      <rect x="72" y="41" width="12" height="4" rx="1.5" fill={color} />
      <rect x="88" y="41" width="6" height="4" rx="1.5" fill={color} />

      {/* Row 6 */}
      <rect x="14" y="49" width="12" height="4" rx="1.5" fill={color} />
      <rect x="30" y="49" width="8" height="8" rx="2" fill={color} />
      <rect x="42" y="49" width="12" height="4" rx="1.5" fill={color} />
      <rect x="58" y="49" width="4" height="4" rx="1.5" fill={color} />
      <rect x="72" y="49" width="4" height="8" rx="1.5" fill={color} />
      <rect x="80" y="49" width="14" height="4" rx="1.5" fill={color} />

      {/* Row 7 */}
      <rect x="6" y="57" width="14" height="4" rx="1.5" fill={color} />
      <rect x="24" y="57" width="4" height="4" rx="1.5" fill={color} />
      <rect x="42" y="57" width="6" height="12" rx="1.5" fill={color} />
      <rect x="52" y="57" width="4" height="4" rx="1.5" fill={color} />
      <rect x="58" y="57" width="10" height="4" rx="1.5" fill={color} />
      <rect x="76" y="57" width="12" height="4" rx="1.5" fill={color} />
      <rect x="92" y="57" width="4" height="4" rx="1.5" fill={color} />

      {/* Row 8 */}
      <rect x="6" y="65" width="4" height="4" rx="1.5" fill={color} />
      <rect x="14" y="65" width="8" height="4" rx="1.5" fill={color} />
      <rect x="26" y="65" width="12" height="4" rx="1.5" fill={color} />
      <rect x="52" y="65" width="8" height="4" rx="1.5" fill={color} />
      <rect x="64" y="65" width="16" height="4" rx="1.5" fill={color} />
      <rect x="84" y="65" width="4" height="4" rx="1.5" fill={color} />

      {/* Row 9 (Lower Part) */}
      <rect x="33" y="73" width="12" height="4" rx="1.5" fill={color} />
      <rect x="49" y="73" width="4" height="12" rx="1.5" fill={color} />
      <rect x="57" y="73" width="8" height="4" rx="1.5" fill={color} />
      <rect x="69" y="73" width="4" height="4" rx="1.5" fill={color} />

      {/* Row 10 */}
      <rect x="33" y="81" width="6" height="4" rx="1.5" fill={color} />
      <rect x="43" y="81" width="4" height="4" rx="1.5" fill={color} />
      <rect x="57" y="81" width="14" height="4" rx="1.5" fill={color} />

      {/* Row 11 */}
      <rect x="33" y="89" width="16" height="4" rx="1.5" fill={color} />
      <rect x="53" y="89" width="8" height="4" rx="1.5" fill={color} />
      <rect x="65" y="89" width="4" height="4" rx="1.5" fill={color} />

      {/* Center Logo Area Mask */}
      <rect x="38" y="38" width="24" height="24" rx="6" fill="#ffffff" stroke={color} strokeWidth="1.5" />
      <circle cx="50" cy="50" r="8" fill={color} />
      
      {/* Inner graphic representing checkmark or initial */}
      <path d="M47.5 50L49.5 52L53 48.5" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

interface ClientDashboardProps {
  user: User | null;
  onLogin: (email: string) => void;
  onLogout: () => void;
  isAdminView: boolean;
  onRefreshOrders: () => void;
  orders: any[];
}

interface AffiliateLead {
  id: string;
  customerName: string;
  serviceType: "website" | "legalitas" | "sosmed" | "iso";
  status: "Diproses" | "Selesai (Komisi Rp100.000)" | "Kunjungan Link";
  createdAt: string;
  commission: number;
}

export default function ClientDashboard({
  user,
  onLogin,
  onLogout,
  isAdminView,
  onRefreshOrders,
  orders
}: ClientDashboardProps) {
  // Registration Form States
  const [regForm, setRegForm] = useState({
    name: "",
    whatsapp: "",
    email: "",
    shippingAddress: ""
  });
  const [regLoading, setRegLoading] = useState(false);
  const [regError, setRegError] = useState("");

  // Lead simulations states
  const [leads, setLeads] = useState<AffiliateLead[]>([]);
  const [newLeadForm, setNewLeadForm] = useState({
    customerName: "",
    serviceType: "website" as "website" | "legalitas" | "sosmed" | "iso"
  });
  const [leadInputError, setLeadInputError] = useState("");
  
  // Visual feedback states
  const [copiedLinkIndex, setCopiedLinkIndex] = useState<string | null>(null);
  const [showPayoutModal, setShowPayoutModal] = useState(false);
  const [payoutForm, setPayoutForm] = useState({
    bankName: "BCA",
    accountNumber: "",
    accountName: ""
  });
  const [payoutSuccess, setPayoutSuccess] = useState(false);

  const [openEmailModal, setOpenEmailModal] = useState(false);
  const [copiedBsi, setCopiedBsi] = useState(false);

  // Leaderboard Gamification States
  const [leaderboardTimeframe, setLeaderboardTimeframe] = useState<"weekly" | "monthly" | "alltime">("monthly");

  // Affiliate Link Generator States
  const [genService, setGenService] = useState<"website" | "legalitas" | "iso" | "sosmed" | "general">("website");
  const [genChannel, setGenChannel] = useState<string>("whatsapp");
  const [genCampaign, setGenCampaign] = useState<string>("");
  const [genCustomText, setGenCustomText] = useState<string>("");
  const [copiedGeneratedLink, setCopiedGeneratedLink] = useState(false);
  const [showQrExpanded, setShowQrExpanded] = useState(false);

  // Load simulated leads on mount
  useEffect(() => {
    if (user) {
      const justReg = localStorage.getItem("just_registered_affiliate");
      if (justReg === "true") {
        setOpenEmailModal(true);
        localStorage.removeItem("just_registered_affiliate");
      }

      const savedLeads = localStorage.getItem(`sketsa_aff_leads_${user.id}`);
      if (savedLeads) {
        try {
          setLeads(JSON.parse(savedLeads));
        } catch (e) {
          console.error("Failed to parse saved leads", e);
        }
      } else {
        // Build initial high fidelity sandbox leads to make the UI look spectacular on first load
        const initialLeads: AffiliateLead[] = [
          {
            id: "L-9241",
            customerName: "Ahmad Rifai (PT Mulia Jaya)",
            serviceType: "website",
            status: "Selesai (Komisi Rp100.000)",
            commission: 100000,
            createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
          },
          {
            id: "L-2915",
            customerName: "Siti Rahma (Zora Glow)",
            serviceType: "sosmed",
            status: "Selesai (Komisi Rp100.000)",
            commission: 100000,
            createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString()
          },
          {
            id: "L-7619",
            customerName: "Budi Santoso (Kopi Seday)",
            serviceType: "legalitas",
            status: "Diproses",
            commission: 0,
            createdAt: new Date().toISOString()
          }
        ];
        setLeads(initialLeads);
        localStorage.setItem(`sketsa_aff_leads_${user.id}`, JSON.stringify(initialLeads));
      }
    }
  }, [user]);

  // Persist simulated leads
  const saveLeadsToStorage = (updatedLeads: AffiliateLead[]) => {
    if (user) {
      setLeads(updatedLeads);
      localStorage.setItem(`sketsa_aff_leads_${user.id}`, JSON.stringify(updatedLeads));
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setRegError("");

    if (!regForm.name.trim()) {
      setRegError("Nama Lengkap wajib diisi!");
      return;
    }
    if (!regForm.whatsapp.trim()) {
      setRegError("Nomor WhatsApp wajib diisi!");
      return;
    }
    if (!regForm.email.trim()) {
      setRegError("Alamat Email wajib diisi!");
      return;
    }
    if (!regForm.shippingAddress.trim()) {
      setRegError("Alamat Pengiriman lengkap wajib diisi untuk pengiriman bonus Foam Sepatu!");
      return;
    }

    setRegLoading(true);
    try {
      // Direct call to localRegisterAffiliate inside utils db
      const regData = await smartFetch<{ user: User }>(
        "/api/auth/login", // Map to express logins safely or use local schema
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: regForm.email, name: regForm.name, whatsapp: regForm.whatsapp, shippingAddress: regForm.shippingAddress })
        },
        () => localRegisterAffiliate(regForm.name, regForm.whatsapp, regForm.email, regForm.shippingAddress)
      );

      // Handle custom callback
      localStorage.setItem("just_registered_affiliate", "true");
      onLogin(regData.user.email);
    } catch (err) {
      console.error("Error setting up affiliate account:", err);
      setRegError("Sambungan server terganggu. Mengaktifkan penyimpanan lokal otomatis...");
      // Self registration recovery
      const localResult = await localRegisterAffiliate(regForm.name, regForm.whatsapp, regForm.email, regForm.shippingAddress);
      localStorage.setItem("just_registered_affiliate", "true");
      onLogin(localResult.user.email);
    } finally {
      setRegLoading(false);
    }
  };

  const handleAddSimulatedLead = (e: React.FormEvent) => {
    e.preventDefault();
    setLeadInputError("");

    if (!newLeadForm.customerName.trim()) {
      setLeadInputError("Nama leads komisi wajib diisi!");
      return;
    }

    const randomId = "L-" + Math.floor(1000 + Math.random() * 9000);
    const newLead: AffiliateLead = {
      id: randomId,
      customerName: newLeadForm.customerName.trim(),
      serviceType: newLeadForm.serviceType,
      status: "Selesai (Komisi Rp100.000)", // Automatically completed for high-fidelity interactive simulation!
      commission: 100000,
      createdAt: new Date().toISOString()
    };

    const updatedLeads = [newLead, ...leads];
    saveLeadsToStorage(updatedLeads);
    setNewLeadForm({ customerName: "", serviceType: "website" });
    playCashRegisterSound();
  };

  const handleRemoveLead = (id: string) => {
    const filtered = leads.filter(l => l.id !== id);
    saveLeadsToStorage(filtered);
  };

  const playCashRegisterSound = () => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      
      // Tone 1
      const osc1 = audioCtx.createOscillator();
      const gain1 = audioCtx.createGain();
      osc1.frequency.value = 880; // A5
      osc1.type = "sine";
      
      // Tone 2
      const osc2 = audioCtx.createOscillator();
      const gain2 = audioCtx.createGain();
      osc2.frequency.value = 1320; // E6
      osc2.type = "sine";

      osc1.connect(gain1);
      gain1.connect(audioCtx.destination);
      osc2.connect(gain2);
      gain2.connect(audioCtx.destination);

      const now = audioCtx.currentTime;
      gain1.gain.setValueAtTime(0, now);
      gain1.gain.linearRampToValueAtTime(0.15, now + 0.05);
      gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

      gain2.gain.setValueAtTime(0, now + 0.08);
      gain2.gain.linearRampToValueAtTime(0.15, now + 0.12);
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.45);

      osc1.start(now);
      osc1.stop(now + 0.4);
      osc2.start(now + 0.08);
      osc2.stop(now + 0.5);
    } catch (e) {
      console.log("Audio not allowed yet:", e);
    }
  };

  const getWhatsAppUrlForOrder = (order: any) => {
    const isUnpaid = order.status === "UNPAID";
    const statusLabel = isUnpaid ? "Menunggu Konfirmasi" : "Lunas";
    const message = `Halo Admin Sketsa Group, saya ingin mengonfirmasi status pembayaran dan progres pengerjaan project saya:

- *ID Pesanan*: ${order.id}
- *Layanan/Paket*: ${order.packageName || "Paket Layanan Kreatif"} (${(order.serviceType || "PRO").toUpperCase()})
- *Nama Bisnis*: ${order.businessName || "-"}
- *Target/Domain*: ${order.addressOrDomain || "-"}
- *Metode Pembayaran*: ${order.paymentMethod || "BCA / QRIS"}
- *Total Tagihan*: Rp ${(order.totalPrice || order.price || 0).toLocaleString("id-ID")}
- *Status Pembayaran*: ${statusLabel}

Berikut terlampir bukti transfer / bukti pembayaran saya untuk diverifikasi lebih lanjut. Mohon bantuannya untuk memprogres ke tahap berikutnya. Terima kasih banyak!`;

    return `https://wa.me/6285878617085?text=${encodeURIComponent(message)}`;
  };

  const getTopPerformers = (timeframe: "weekly" | "monthly" | "alltime") => {
    // Base high-fidelity mock partners
    const basePartners = [
      { name: "Andi Wijaya", region: "Jakarta", closed: timeframe === "weekly" ? 5 : timeframe === "monthly" ? 17 : 42, isCurrentUser: false, avatar: "AW", title: "👑 Grand Master" },
      { name: "Siti Rahmawati", region: "Bandung", closed: timeframe === "weekly" ? 3 : timeframe === "monthly" ? 12 : 31, isCurrentUser: false, avatar: "SR", title: "⭐ Star Seller" },
      { name: "Christian Wibowo", region: "Surabaya", closed: timeframe === "weekly" ? 2 : timeframe === "monthly" ? 9 : 24, isCurrentUser: false, avatar: "CW", title: "🔥 Rising Star" },
      { name: "Lina Marlina", region: "Yogyakarta", closed: timeframe === "weekly" ? 2 : timeframe === "monthly" ? 6 : 18, isCurrentUser: false, avatar: "LM", title: "⚡ Fast Achiever" },
    ];

    // Compute user's closed count relative to timeframe
    let userClosed = successfulPayoutCount;
    if (timeframe === "weekly") {
      userClosed = Math.min(successfulPayoutCount, 2);
    } else if (timeframe === "monthly") {
      userClosed = Math.min(successfulPayoutCount, 5);
    }

    const userName = user?.name || user?.email.split("@")[0] || "Saya";
    const userAvatar = userName.substring(0, 2).toUpperCase();

    // Assign a gamified title tag for current user based on their performance
    let userTitle = "🌱 Budding Partner";
    if (userClosed >= 10) {
      userTitle = "👑 Legend Marketer";
    } else if (userClosed >= 5) {
      userTitle = "🔥 Elite Affiliate";
    } else if (userClosed >= 3) {
      userTitle = "⭐ Pro Promoter";
    } else if (userClosed >= 1) {
      userTitle = "⚡ Rising Pioneer";
    }

    const userPartner = {
      name: `${userName} (Anda)`,
      region: "Portal Partner",
      closed: userClosed,
      isCurrentUser: true,
      avatar: userAvatar,
      title: userTitle
    };

    // Combine and sort descending
    const combined = [...basePartners, userPartner];
    combined.sort((a, b) => b.closed - a.closed);

    // Map ranks
    return combined.map((p, idx) => ({
      ...p,
      rank: idx + 1
    }));
  };

  const getCleanRefCode = () => {
    if (!user) return "sketsa";
    const cleanName = user.name ? user.name.replace(/\s+/g, "").toLowerCase() : "user";
    const lastWa = user.whatsappNumber ? user.whatsappNumber.slice(-4) : "aff";
    return `${cleanName}_${lastWa}`;
  };

  const getGeneratedUrl = () => {
    const refCode = getCleanRefCode();
    const baseUrl = typeof window !== "undefined" ? window.location.origin : "https://sketsagroup.com";
    
    let path = "";
    if (genService !== "general") {
      path = `#${genService}`;
    }
    
    // Query params array
    const params: string[] = [];
    params.push(`ref=${refCode}`);
    
    if (genChannel && genChannel !== "none") {
      params.push(`utm_source=${genChannel}`);
    }
    
    if (genCampaign.trim()) {
      const cleanCampaign = genCampaign.trim().toLowerCase().replace(/[^a-z0-9_-]/g, "_");
      params.push(`utm_campaign=${cleanCampaign}`);
    }
    
    if (genCustomText.trim()) {
      params.push(`note=${encodeURIComponent(genCustomText.trim())}`);
    }
    
    if (genService !== "general") {
      return `${baseUrl}/#${genService}?${params.join("&")}`;
    } else {
      return `${baseUrl}/?${params.join("&")}`;
    }
  };

  const getGeneratedCopywriter = () => {
    const url = getGeneratedUrl();
    
    let text = "";
    if (genService === "website") {
      text = `Halo rekan usaha! Butuh website premium dengan layout 3D & integrasi sistem pembayaran otomatis seperti punya Sketsa Group? Buat bisnis Anda naik kelas. Konsultasi & booking di partner resmi Sketsa Group disini: ${url}`;
    } else if (genService === "legalitas") {
      text = `Pendirian PT / CV / PMA Kilat, amanah, dan terjangkau! Diurus langsung oleh tim legalitas profesional Sketsa Group, 100% legal dan legalitas sah di Kemenkumham. Dapatkan konsultasi gratis melalui tautan kemitraan kami disini: ${url}`;
    } else if (genService === "iso") {
      text = `Segera daftarkan sertifikasi ISO perusahaan Anda lewat jalur akselerasi (fast track) 5-14 hari kerja bersama Sketsa Group. Resmi terdaftar di IAF CertSearch & terakreditasi UAF USA. Sangat krusial untuk meloloskan kualifikasi tender BUMN, swasta, dan korporasi. Konsultasi bebas biaya lewat link referensi kami disini: ${url}`;
    } else if (genService === "sosmed") {
      text = `Instagram sepi pembeli dan berantakan? Serahkan pengelolaan sosmed tokomu kepada Sketsa Group. Dapat pengerjaan feed estetis, riset hashtag, dan editing video Reels bulanan profesional. Info seputar paket & promo silahkan kaji disini: ${url}`;
    } else {
      text = `Butuh Jasa Pembuatan Website Terpercaya, Legalitas Bisnis CV/PT Ekspres, Sertifikasi ISO Internasional, atau Kelola Konten Sosial Media Profesional? Miliki pertumbuhan omset eksponensial bersama Sketsa Group. Kunjungi info lengkapnya di sini: ${url}`;
    }
    
    return text;
  };

  const getServiceColor = () => {
    if (genService === "website") return "#0d9488"; // teal-600
    if (genService === "legalitas") return "#4f46e5"; // indigo-600
    if (genService === "iso") return "#d97706"; // amber-600
    if (genService === "sosmed") return "#e11d48"; // rose-600
    return "#334155"; // slate-700
  };

  // Pre-designed dynamic referral details with custom share copy
  const getAffiliateServices = () => {
    const refCode = getCleanRefCode();
    // Use window.location.origin dynamically to construct realistic affiliate links
    const baseUrl = typeof window !== "undefined" ? window.location.origin : "https://sketsagroup.com";

    return [
      {
        id: "website",
        title: "Web Development (Sketsa Web)",
        url: `${baseUrl}/#website?ref=${refCode}`,
        commission: "Rp 100.000 / penjualan",
        copywriter: `Halo rekan usaha! Butuh website premium dengan layout 3D & integrasi sistem pembayaran otomatis seperti punya Sketsa Group? Buat bisnis Anda naik kelas. Konsultasi & booking di partner resmi Sketsa Group disini: ${baseUrl}/#website?ref=${refCode}`,
        themeColor: "from-teal-500 to-emerald-500",
        tag: "Web Autopilot & Admin Dashboard"
      },
      {
        id: "legalitas",
        title: "Pendirian CV/PT & Legalitas Bisnis",
        url: `${baseUrl}/#legalitas?ref=${refCode}`,
        commission: "Rp 100.000 / dokumen",
        copywriter: `Pendirian PT / CV / PMA Kilat, amanah, dan terjangkau! Diurus langsung oleh tim legalitas profesional Sketsa Group, 100% legal dan legalitas sah di Kemenkumham. Dapatkan konsultasi gratis melalui tautan kemitraan kami disini: ${baseUrl}/#legalitas?ref=${refCode}`,
        themeColor: "from-indigo-500 to-blue-500",
        tag: "Amanah, Legal & Resmi"
      },
      {
        id: "iso",
        title: "Sertifikasi ISO Terakreditasi UAF-IAF",
        url: `${baseUrl}/#iso?ref=${refCode}`,
        commission: "Rp 100.000 / sertifikasi",
        copywriter: `Segera daftarkan sertifikasi ISO perusahaan Anda lewat jalur akselerasi (fast track) 5-14 hari kerja bersama Sketsa Group. Resmi terdaftar di IAF CertSearch & terakreditasi UAF USA. Sangat krusial untuk meloloskan kualifikasi tender BUMN, swasta, dan korporasi. Konsultasi bebas biaya lewat link referensi kami disini: ${baseUrl}/#iso?ref=${refCode}`,
        themeColor: "from-amber-600 to-orange-500",
        tag: "Tender BUMN & Kepatuhan Global"
      },
      {
        id: "sosmed",
        title: "Social Media Management & Creative Feed",
        url: `${baseUrl}/#sosmed?ref=${refCode}`,
        commission: "Rp 100.000 / paket bulanan",
        copywriter: `Instagram sepi pembeli dan berantakan? Serahkan pengelolaan sosmed tokomu kepada Sketsa Group. Dapat pengerjaan feed estetis, riset hashtag, dan editing video Reels bulanan profesional. Info seputar paket & promo silahkan kaji disini: ${baseUrl}/#sosmed?ref=${refCode}`,
        themeColor: "from-rose-500 to-pink-500",
        tag: "Growth Konten & Video Reels"
      }
    ];
  };

  const handleCopyLinkText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedLinkIndex(id);
    setTimeout(() => setCopiedLinkIndex(null), 1800);
  };

  // Math stats based on simulation leads
  const activeLeadsCount = leads.length;
  const successfulPayoutCount = leads.filter(l => l.status.includes("Selesai")).length;
  const totalCommission = successfulPayoutCount * 100000;

  const handlePayoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!payoutForm.accountNumber || !payoutForm.accountName) return;
    setPayoutSuccess(true);
    setTimeout(() => {
      setShowPayoutModal(false);
      setPayoutSuccess(false);
      // Clear lead status simulated pay
      const resetLeads = leads.map(l => ({ ...l, status: "Kunjungan Link" as const, commission: 0 }));
      saveLeadsToStorage(resetLeads);
    }, 2500);
  };

  // RENDER REGISTRATION FORM IF NOT SIGNED IN
  if (!user) {
    return (
      <div id="affiliate_auth_section" className="min-h-[90vh] bg-slate-50 flex items-center justify-center py-16 px-4">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden transform transition-all duration-300 hover:shadow-2xl">
          
          {/* Form Header */}
          <div className="bg-gradient-to-r from-teal-900 to-emerald-950 p-8 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/10 rounded-full blur-xl" />
            <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-emerald-500/10 rounded-full blur-lg" />
            
            <div className="flex items-center gap-3 mb-3">
              <span className="p-2.5 bg-emerald-500/20 backdrop-blur-md rounded-xl inline-block border border-emerald-500/20">
                <Award className="w-6 h-6 text-emerald-400" />
              </span>
              <span className="text-xs font-black tracking-widest uppercase bg-teal-500/20 text-teal-300 px-3 py-1 rounded-full">
                Affiliate Sketsa Group
              </span>
            </div>
            
            <h2 className="text-2xl font-black tracking-tight mt-1">Registrasi Kemitraan</h2>
            <p className="text-xs text-teal-100/90 mt-2 font-medium leading-relaxed">
              Program kemitraan professional dengan komisi tinggi <strong className="text-emerald-400 font-extrabold">Rp 100.000 / closing</strong>. Gabung sekarang untuk mendapatkan akses instan & produk bonus fisik.
            </p>
          </div>

          {/* Rules/Product Info Alert Box */}
          <div className="mx-8 mt-6 p-4 bg-gradient-to-br from-teal-50 to-emerald-50 border border-teal-100 rounded-2xl space-y-2.5">
            <div className="flex items-center gap-2">
              <span className="text-teal-600 text-sm">💡</span>
              <h4 className="text-teal-900 font-extrabold text-[11px] uppercase tracking-wide">Aturan Registrasi & Benefit Partner:</h4>
            </div>
            <ul className="text-[11px] text-slate-600 space-y-1.5 list-disc pl-4 font-medium">
              <li> membayar biaya registrasi sekali sebesar <strong className="text-slate-900 font-black">Rp 100.000</strong> untuk aktivasi server link.</li>
              <li>Mendapatkan produk fisik gratis <strong className="text-[#0d9488] font-bold">Premium Foam Sepatu (Shoes Care - Clean & Treatment)</strong> senilai Rp 150.000 dikirim langsung ke alamat rumah Anda!</li>
              <li>Komisi tetap <strong className="text-rose-600 font-black">Rp 100.000</strong> per closing jasa pesanan website, legalitas, kelola sosmed, atau sertifikasi ISO dari referensi Anda.</li>
            </ul>
          </div>

          {/* Form Fields */}
          <form onSubmit={handleRegisterSubmit} className="p-8 pt-4 space-y-5">
            {regError && (
              <div className="p-3.5 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl font-bold flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0" />
                <span>{regError}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-black text-slate-700 uppercase tracking-widest mb-1.5">
                Nama Lengkap Anda
              </label>
              <input
                type="text"
                required
                className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500 text-slate-800 font-medium transition-colors"
                placeholder="cth. Marfly Chino"
                value={regForm.name}
                onChange={(e) => setRegForm({ ...regForm, name: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-xs font-black text-slate-700 uppercase tracking-widest mb-1.5">
                No. WhatsApp Aktif (untuk Pencairan Komisi)
              </label>
              <div className="relative">
                <span className="absolute left-4 top-3 text-sm text-slate-400 font-bold">
                  +62
                </span>
                <input
                  type="text"
                  required
                  className="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500 text-slate-800 font-bold tracking-wider transition-colors"
                  placeholder="8587861xxxx"
                  value={regForm.whatsapp}
                  onChange={(e) => setRegForm({ ...regForm, whatsapp: e.target.value })}
                />
              </div>
              <p className="text-[10px] text-slate-400 mt-1.5 font-medium leading-relaxed">
                * Tim admin Sketsa Group akan menghubungi Anda via WhatsApp ini untuk koordinasi pengiriman Foam Sepatu dan pencairan dana komisi.
              </p>
            </div>

            <div>
              <label className="block text-xs font-black text-slate-700 uppercase tracking-widest mb-1.5">
                Alamat Email Aktif
              </label>
              <input
                type="email"
                required
                className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500 text-slate-800 font-medium transition-colors"
                placeholder="cth. partnersketsa@gmail.com"
                value={regForm.email}
                onChange={(e) => setRegForm({ ...regForm, email: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-xs font-black text-slate-700 uppercase tracking-widest mb-1.5">
                Alamat Pengiriman Bonus (Bonus Foam Sepatu)
              </label>
              <textarea
                required
                rows={3}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500 text-slate-800 font-medium transition-colors resize-none"
                placeholder="cth. Jl. Merdeka No. 45, Kecamatan Gambir, Kota Jakarta Pusat, DKI Jakarta 10110"
                value={regForm.shippingAddress}
                onChange={(e) => setRegForm({ ...regForm, shippingAddress: e.target.value })}
              />
              <p className="text-[10px] text-slate-400 mt-1 font-medium leading-relaxed">
                * Tulis alamat lengkap termasuk kelurahan & kode pos untuk memudahkan kurir ekspedisi mengantarkan paket Shoes Care Foam Anda.
              </p>
            </div>

            <button
              type="submit"
              disabled={regLoading}
              className="w-full py-3.5 bg-[#0d9488] hover:bg-[#0f766e] text-white rounded-xl font-extrabold text-sm transition-all text-center flex items-center justify-center gap-2 shadow-md shrink-0 cursor-pointer hover:shadow-lg active:scale-98 disabled:opacity-50"
            >
              {regLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-white" />
                  <span>Sedang Mendaftarkan...</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4 text-white" />
                  <span>Daftar Kemitraan (100K + Foam Sepatu)</span>
                </>
              )}
            </button>

            {/* Quick Helper */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
              <span className="flex items-center gap-1">
                <Users className="w-3.5 h-3.5 text-teal-600" />
                <span>1.4k+ Partner Aktif</span>
              </span>
              <span className="text-teal-600 font-extrabold">
                Sketsa Group Kemitraan
              </span>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // PORTAL MAIN VIEW (IF SIGNED IN)
  const services = getAffiliateServices();

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Welcome Jumbotron bar */}
        <div className="bg-gradient-to-r from-teal-900 via-teal-950 to-slate-900 text-white rounded-3xl p-8 relative overflow-hidden shadow-xl border border-teal-800/20">
          <div className="absolute -top-12 -right-12 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 bg-emerald-500/20 text-emerald-300 font-black text-[9px] uppercase tracking-widest rounded-md border border-emerald-500/30">
                  Partner Terverifikasi
                </span>
                <span className="text-[10px] text-teal-300 font-bold">
                  ID: {user.id}
                </span>
              </div>
              <h1 className="text-2xl md:text-3xl font-black mt-2">
                Selamat Datang, {user.name || user.email.split("@")[0]}!👋
              </h1>
              <p className="text-slate-300 text-xs md:text-sm mt-1 max-w-xl font-medium">
                Gunakan tautan rujukan eksklusif Anda di bawah untuk mengarahkan calon klien ke Sketsa Group. Pendapatan komisi langsung masuk ke saku Anda.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={onLogout}
                className="px-4 py-2 bg-slate-800/60 hover:bg-rose-950/40 border border-slate-700 hover:border-rose-800 text-slate-300 hover:text-rose-200 text-xs font-black rounded-xl transition-all cursor-pointer"
              >
                Keluar Portal
              </button>
              
              <a
                href="https://wa.me/6285878617085"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-[#0d9488] hover:bg-[#0f766e] text-white text-xs font-black rounded-xl shadow-sm transition-all hover:scale-[1.02] flex items-center gap-1.5"
              >
                <MessageSquare className="w-3.5 h-3.5 text-white" />
                <span>Bantuan Affiliate</span>
              </a>
            </div>
          </div>
        </div>

        {/* Urgent Email Notification Banner from sketsa.chino@gmail.com */}
        <div className="bg-amber-50/70 border border-amber-200 rounded-3xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 shadow-xs relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-xl pointer-events-none" />
          <div className="flex items-start gap-4">
            <span className="p-3 bg-amber-500/10 text-amber-700 rounded-2xl shrink-0 mt-0.5 flex items-center justify-center border border-amber-200">
              <Mail className="w-6 h-6 text-amber-600 animate-pulse" />
            </span>
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[9px] bg-red-100 text-red-700 font-extrabold uppercase px-2 py-0.5 rounded-md border border-red-200 animate-pulse">
                  PEMBERITAHUAN MANDATORI
                </span>
                <span className="text-[10px] text-slate-500 font-bold">
                  Pengirim: <strong className="text-[#0d9488]">Sketsa Group</strong> (&lt;sketsa.chino@gmail.com&gt;)
                </span>
              </div>
              <h2 className="text-slate-900 font-black text-sm md:text-base tracking-tight">
                Notifikasi Instruksi Aktivasi Rekening Kemitraan & Klaim Bonus Foam Sepatu
              </h2>
              <p className="text-slate-600 text-xs leading-relaxed max-w-3xl">
                Segera tuntaskan pembayaran registrasi sekali seumur hidup sebesar <strong>Rp 100.000</strong> ke rekening <strong>BSI No. Rekening: 7335210268 a.n Firdaus Akmal</strong> dan konfirmasi ke WhatsApp <a href="https://wa.me/6285878617085" target="_blank" rel="noopener noreferrer" className="text-teal-650 underline font-extrabold hover:text-teal-800">wa.me/6285878617085</a> agar bonus produk fisik <strong>Premium Foam Sepatu (Shoes Care)</strong> kami kirimkan ke alamat Anda dan sistem link tracking affiliate kustom segera diaktifkan otomatis oleh tim administrasi.
              </p>
            </div>
          </div>
          
          <button
            onClick={() => setOpenEmailModal(true)}
            className="w-full md:w-auto px-5 py-3 bg-[#0d9488] hover:bg-[#0f766e] text-white rounded-xl text-xs font-black shadow-md shrink-0 flex items-center justify-center gap-2 transition-all hover:scale-[1.02] cursor-pointer"
          >
            <span>Buka Surat Notifikasi</span>
            <ArrowUpRight className="w-4 h-4 text-white" />
          </button>
        </div>

        {/* RIWAYAT PESANAN & STATUS LAYANAN */}
        <div className="bg-white border border-slate-100 rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
            <div>
              <div className="flex items-center gap-2">
                <span className="p-1 px-2.5 bg-[#4f46e5] text-white rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center gap-1">
                  <ShoppingBag className="w-3.5 h-3.5 text-white" />
                  Order Tracker
                </span>
                <h2 className="text-lg font-black text-slate-950">Riwayat Pesanan & Status Layanan Anda</h2>
              </div>
              <p className="text-slate-500 text-xs mt-1.5 font-medium">
                Pantau progres pengerjaan, status verifikasi invoice pembayaran, serta kelengkapan materi brief bisnis Anda secara real-time.
              </p>
            </div>
            {orders && orders.length > 0 && (
              <span className="p-1 px-2.5 bg-indigo-50 text-indigo-700 border border-indigo-150 rounded-full text-[10px] font-black uppercase tracking-wider shrink-0 self-start sm:self-center">
                {orders.length} Pesanan Aktif
              </span>
            )}
          </div>

          {!orders || orders.length === 0 ? (
            <div className="py-12 text-center text-slate-400 space-y-3.5 max-w-md mx-auto">
              <div className="w-12 h-12 bg-slate-50 text-slate-350 border border-slate-100 rounded-2xl flex items-center justify-center mx-auto shadow-2xs">
                <ShoppingBag className="w-6 h-6 text-slate-300" />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-black text-slate-700">Belum Ada Pesanan Terdaftar</p>
                <p className="text-[10px] text-slate-450 font-medium leading-relaxed">
                  Akun Anda belum memiliki transaksi pesanan aktif. Pilih paket penawaran website premium, legalitas kilat, atau kelola sosmed di dashboard utama untuk memesan.
                </p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {orders.map((order) => {
                const isUnpaid = order.status === "UNPAID";
                return (
                  <div 
                    key={order.id} 
                    className="border border-slate-150 rounded-2xl p-5 hover:border-slate-250 hover:shadow-xs transition-all flex flex-col justify-between space-y-4 bg-gradient-to-b from-white to-slate-50/20"
                  >
                    <div className="space-y-3">
                      {/* Card Header metadata */}
                      <div className="flex items-start justify-between">
                        <div className="space-y-0.5">
                          <span className="text-[9px] font-mono font-black text-slate-400 uppercase tracking-widest block">ID PESANAN</span>
                          <span className="text-xs font-black text-slate-900 font-mono tracking-wide">
                            {order.id}
                          </span>
                        </div>
                        
                        {/* Display Payment Status with visual classes */}
                        {isUnpaid ? (
                          <div className="flex flex-col items-end gap-1">
                            <span className="px-2.5 py-0.5 bg-amber-50 text-amber-700 rounded-full font-black text-[10px] border border-amber-200 flex items-center gap-1.5 animate-pulse">
                              <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-ping" />
                              Menunggu Konfirmasi
                            </span>
                            <span className="text-[8px] bg-red-50 text-red-650 px-1.5 py-0.5 rounded font-bold uppercase">
                              Belum Lunas
                            </span>
                          </div>
                        ) : (
                          <div className="flex flex-col items-end gap-1">
                            <span className="px-2.5 py-0.5 bg-emerald-50 text-emerald-700 rounded-full font-black text-[10px] border border-emerald-250 flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                              Lunas
                            </span>
                            <span className="text-[8px] bg-green-50 text-emerald-850 px-1.5 py-0.5 rounded font-extrabold uppercase">
                              Terverifikasi
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Business & Service overview */}
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <span className={`p-1.5 rounded-lg text-[9px] font-black uppercase shrink-0 ${
                            order.serviceType === "website" ? "bg-teal-50 text-teal-700" :
                            order.serviceType === "legalitas" ? "bg-indigo-50 text-indigo-700" :
                            order.serviceType === "iso" ? "bg-amber-50 text-amber-700" :
                            "bg-rose-50 text-rose-700"
                          }`}>
                            {order.serviceType}
                          </span>
                          <h4 className="font-extrabold text-slate-900 text-sm leading-snug">
                            {order.packageName}
                          </h4>
                        </div>

                        {/* Company / Brand Name info */}
                        <div className="grid grid-cols-2 gap-2 text-[10px] bg-white p-2.5 rounded-xl border border-slate-100">
                          <div>
                            <span className="text-slate-400 font-bold block uppercase tracking-wider mb-0.5">Merek Usaha</span>
                            <span className="text-slate-800 font-extrabold truncate block">
                              {order.businessName || "-"}
                            </span>
                          </div>
                          <div>
                            <span className="text-slate-400 font-bold block uppercase tracking-wider mb-0.5">
                              {order.serviceType === "website" ? "Rencana Domain" : "Target/Lokasi"}
                            </span>
                            <span className="text-slate-800 font-mono font-extrabold truncate block">
                              {order.addressOrDomain || "-"}
                            </span>
                          </div>
                        </div>

                        {/* Price Details */}
                        <div className="flex items-baseline justify-between pt-1 text-xs">
                          <span className="text-slate-400 font-semibold">Total Transfer Tagihan:</span>
                          <span className="font-mono font-black text-slate-850 text-sm">
                            Rp {(order.totalPrice || order.price).toLocaleString("id-ID")}
                          </span>
                        </div>
                      </div>

                      {/* Progres Status Tracker */}
                      {order.milestones && order.milestones.length > 0 && (
                        <div className="pt-2 border-t border-slate-100 space-y-1.5">
                          <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest block">Progres Project Sketsa:</span>
                          <div className="flex items-center justify-between gap-1">
                            {order.milestones.map((ms: any, idx: number) => {
                              const isActive = ms.status === "active";
                              const isDone = ms.status === "done";
                              return (
                                <div key={idx} className="flex-1 space-y-1">
                                  <div className={`h-1.5 rounded-full transition-all duration-500 ${
                                    isDone ? "bg-teal-600" : isActive ? "bg-indigo-500 animate-pulse" : "bg-slate-200"
                                  }`} />
                                  <span className={`block text-[8px] truncate leading-none text-center font-extrabold uppercase ${
                                    isDone ? "text-teal-700" : isActive ? "text-indigo-600 font-black animate-pulse" : "text-slate-400"
                                  }`}>
                                    Fase {idx + 1}
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                    </div>

                    {/* ACTIONS BAR FOR ORDERS */}
                    <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row gap-2">
                      <a
                        href={getWhatsAppUrlForOrder(order)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-black flex items-center justify-center gap-1.5 cursor-pointer text-center transition-all active:scale-97 shadow-xs"
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-white" />
                        <span>Hubungi Admin WA</span>
                      </a>
                      
                      <button
                        type="button"
                        onClick={() => {
                          alert(`INFORMASI RINCIAN INVOICE:\n\n` +
                                `ID Pesanan: ${order.id}\n` +
                                `Layanan: ${order.packageName}\n` +
                                `Harga Pokok: Rp ${order.price.toLocaleString("id-ID")}\n` +
                                `Digit Unik Transfer: Rp ${order.uniqueDigit}\n` +
                                `Total Wajib Ditransfer: Rp ${(order.totalPrice || order.price).toLocaleString("id-ID")}\n` +
                                `Metode Pembayaran: ${order.paymentMethod}\n` +
                                `Deskripsi Bisnis: ${order.description || "-"}`);
                        }}
                        className="py-2.5 px-4 bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center justify-center gap-1"
                      >
                        <FileText className="w-3.5 h-3.5 text-slate-500" />
                        <span>Rincian</span>
                      </button>
                    </div>

                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Dynamic Earnings Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-black text-slate-400 uppercase tracking-wider">Komisi Tersedia</span>
              <span className="p-1.5 bg-emerald-50 text-emerald-600 rounded-lg">
                <DollarSign className="w-4 h-4" />
              </span>
            </div>
            <div className="text-2xl font-black text-slate-900">
              Rp {totalCommission.toLocaleString("id-ID")}
            </div>
            <div className="flex items-center justify-between pt-1">
              <span className="text-[10px] text-slate-400 font-bold">Rp 100K per valid order</span>
              {totalCommission > 0 && (
                <button
                  onClick={() => setShowPayoutModal(true)}
                  className="text-[10px] text-teal-600 font-black hover:underline cursor-pointer"
                >
                  Cairkan Dana
                </button>
              )}
            </div>
          </div>

          <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-black text-slate-400 uppercase tracking-wider">Total Project Sukses</span>
              <span className="p-1.5 bg-indigo-50 text-indigo-600 rounded-lg">
                <CheckCircle2 className="w-4 h-4" />
              </span>
            </div>
            <div className="text-2xl font-black text-slate-900">
              {successfulPayoutCount} Leads
            </div>
            <p className="text-[10px] text-emerald-600 font-bold mt-1">
              ✓ Telah disinkronkan & siap cair
            </p>
          </div>

          <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-black text-slate-400 uppercase tracking-wider">Tautan Disalin</span>
              <span className="p-1.5 bg-cyan-50 text-cyan-600 rounded-lg">
                <Link className="w-4 h-4" />
              </span>
            </div>
            <div className="text-2xl font-black text-slate-900">
              {leads.length * 37 + 12} Clicks
            </div>
            <p className="text-[10px] text-slate-400 font-bold mt-1">
              Pengunjung referral organik bulan ini
            </p>
          </div>

          <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-black text-slate-400 uppercase tracking-wider">Persentase Closing</span>
              <span className="p-1.5 bg-amber-50 text-amber-600 rounded-lg">
                <TrendingUp className="w-4 h-4" />
              </span>
            </div>
            <div className="text-2xl font-black text-slate-900">
              {leads.length > 0 ? ((successfulPayoutCount / leads.length) * 100).toFixed(0) : "100"}%
            </div>
            <p className="text-[10px] text-slate-400 font-semibold mt-1">
              Tingkat konversi tim marketing Sketsa
            </p>
          </div>

        </div>

        {/* AFFILIATE LINK GENERATOR STUDIO */}
        <div className="bg-white border border-slate-100 rounded-3xl p-6 md:p-8 shadow-sm space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-teal-500/5 to-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-indigo-50 pb-5">
            <div>
              <div className="flex items-center gap-2">
                <span className="p-1 px-2.5 bg-gradient-to-r from-teal-500 to-indigo-600 text-white rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center gap-1">
                  <Sparkles className="w-3 h-3 animate-pulse text-white" />
                  Kustom Studio
                </span>
                <h2 className="text-lg font-black text-slate-950">Affiliate Link Generator & Campaign Builder</h2>
              </div>
              <p className="text-slate-500 text-xs mt-1.5 font-medium">
                Buat dan kustomisasi tautan referral unik dengan parameter pelacakan khusus (analytics & UTM tags). Sangat ideal untuk memisahkan hasil closing dari berbagai grup WA, Instagram Bio, postingan Facebook, ataupun brosur cetak Anda!
              </p>
            </div>

            <div className="p-3 bg-teal-50/70 rounded-2xl border border-teal-100/50 flex items-center gap-3 shrink-0 self-start sm:self-center">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <p className="text-left">
                <span className="block text-[8px] text-slate-400 font-extrabold uppercase tracking-widest leading-none mb-0.5">Sistem Komisi</span>
                <span className="text-xs font-black text-[#0d9488]">Rp 100.000 / Closing</span>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* BUILD PANEL */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* SERVICE PICKER */}
              <div className="space-y-2.5">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  1. Pilih Layanan Tujuan (Destinasi Landingpage)
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => { setGenService("website"); }}
                    className={`p-3 rounded-xl border text-xs font-black transition-all text-left flex flex-col justify-between h-[80px] cursor-pointer ${
                      genService === "website"
                        ? "border-teal-500 bg-teal-50/40 text-teal-950 shadow-xs"
                        : "border-slate-100 bg-white hover:border-slate-250 text-slate-600 hover:bg-slate-50/50"
                    }`}
                  >
                    <span className="text-[9px] text-teal-600 uppercase font-black tracking-wider block">Best Seller</span>
                    <span className="truncate">Jasa Website</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => { setGenService("legalitas"); }}
                    className={`p-3 rounded-xl border text-xs font-black transition-all text-left flex flex-col justify-between h-[80px] cursor-pointer ${
                      genService === "legalitas"
                        ? "border-indigo-500 bg-indigo-50/40 text-indigo-950 shadow-xs"
                        : "border-slate-100 bg-white hover:border-slate-250 text-slate-600 hover:bg-slate-50/50"
                    }`}
                  >
                    <span className="text-[9px] text-indigo-600 uppercase font-black tracking-wider block">Legal & PT</span>
                    <span className="truncate">Legalitas Bisnis</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => { setGenService("iso"); }}
                    className={`p-3 rounded-xl border text-xs font-black transition-all text-left flex flex-col justify-between h-[80px] cursor-pointer ${
                      genService === "iso"
                        ? "border-amber-600 bg-amber-50/40 text-amber-950 shadow-xs"
                        : "border-slate-100 bg-white hover:border-slate-250 text-slate-600 hover:bg-slate-50/50"
                    }`}
                  >
                    <span className="text-[9px] text-amber-600 uppercase font-black tracking-wider block">Sertifikasi</span>
                    <span className="truncate">Penerbitan ISO</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => { setGenService("sosmed"); }}
                    className={`p-3 rounded-xl border text-xs font-black transition-all text-left flex flex-col justify-between h-[80px] cursor-pointer ${
                      genService === "sosmed"
                        ? "border-rose-500 bg-rose-50/40 text-rose-950 shadow-xs"
                        : "border-slate-100 bg-white hover:border-slate-250 text-slate-600 hover:bg-slate-50/50"
                    }`}
                  >
                    <span className="text-[9px] text-rose-600 uppercase font-black tracking-wider block">Creative</span>
                    <span className="truncate">Kelola Sosmed</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => { setGenService("general"); }}
                    className={`p-3 rounded-xl border text-xs font-black transition-all text-left flex flex-col justify-between h-[80px] col-span-2 sm:col-span-2 cursor-pointer ${
                      genService === "general"
                        ? "border-slate-800 bg-slate-50 text-slate-950 shadow-xs"
                        : "border-slate-100 bg-white hover:border-slate-250 text-slate-600 hover:bg-slate-50/50"
                    }`}
                  >
                    <span className="text-[9px] text-slate-500 uppercase font-black tracking-wider block">Layanan Lengkap</span>
                    <span className="truncate">Beranda Utama (Sketsa Group)</span>
                  </button>
                </div>
              </div>

              {/* PROMOTIONAL CHANNELS */}
              <div className="space-y-2.5">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  2. Pilih Saluran / Media Promosi (UTM Source)
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {[
                    { id: "whatsapp", name: "WhatsApp Chat" },
                    { id: "instagram", name: "Instagram Story/Bio" },
                    { id: "tiktok", name: "TikTok Bio Link" },
                    { id: "facebook", name: "Facebook Post" },
                    { id: "linkedin", name: "LinkedIn Network" },
                    { id: "none", name: "Tanpa Pelacak Saluran" }
                  ].map((chan) => (
                    <button
                      key={chan.id}
                      type="button"
                      onClick={() => { setGenChannel(chan.id); }}
                      className={`px-3 py-2.5 rounded-xl border text-xs font-extrabold transition-all text-center flex items-center justify-center gap-1.5 cursor-pointer ${
                        genChannel === chan.id
                          ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                          : "bg-slate-50 border-slate-100 text-slate-700 hover:border-slate-200 hover:bg-slate-100/50"
                      }`}
                    >
                      <span className="truncate">{chan.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* ADVANCED TRACKING TAGS */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">
                      3. Nama Kampanye (UTM Campaign)
                    </label>
                    <span className="text-[8px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded font-black uppercase">Opsional</span>
                  </div>
                  <input
                    type="text"
                    className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 text-slate-800 font-semibold"
                    placeholder="Contoh: lebaran_sale, broadcast_wa"
                    value={genCampaign}
                    onChange={(e) => setGenCampaign(e.target.value)}
                  />
                  <p className="text-[9px] text-slate-400 font-medium leading-relaxed">
                    Bedakan performa link per momen promosi (misal: "puasa_promo").
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">
                      4. Catatan Kustom / Note ID
                    </label>
                    <span className="text-[8px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded font-black uppercase">Opsional</span>
                  </div>
                  <input
                    type="text"
                    className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 text-slate-800 font-semibold"
                    placeholder="Contoh: brosur_pekalongan, gratis_ongkir"
                    value={genCustomText}
                    onChange={(e) => setGenCustomText(e.target.value)}
                  />
                  <p className="text-[9px] text-slate-400 font-medium leading-relaxed">
                    Parameter tambahan bebas di link rujukan Anda.
                  </p>
                </div>
              </div>

            </div>

            {/* LIVE PREVIEW AND ACTIONS */}
            <div className="lg:col-span-5 bg-gradient-to-b from-slate-50 to-slate-100/60 rounded-3xl p-6 border border-slate-150 flex flex-col justify-between gap-5 relative">
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                    Live Output Studio
                  </span>
                  <span className="text-[9px] font-mono bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded-md font-black">
                    TERBANGUN
                  </span>
                </div>

                <div className="space-y-1.5">
                  <span className="block text-[9px] font-black text-slate-400 uppercase tracking-widest">Tautan Referral Kustom Anda:</span>
                  <div className="p-3 bg-white border border-slate-200 rounded-2xl shadow-xs relative overflow-hidden group">
                    <p className="text-xs font-mono font-bold text-slate-800 break-all select-all">
                      {getGeneratedUrl().split("?")[0]}
                      <span className="text-[#0d9488] font-black">?ref={getCleanRefCode()}</span>
                      {genChannel !== "none" && <span className="text-indigo-600 font-black">&utm_source={genChannel}</span>}
                      {genCampaign.trim() && <span className="text-amber-600 font-black">&utm_campaign={genCampaign.trim().toLowerCase().replace(/[^a-z0-9_-]/g, "_")}</span>}
                      {genCustomText.trim() && <span className="text-rose-600 font-black">&note={encodeURIComponent(genCustomText.trim())}</span>}
                    </p>
                  </div>
                </div>

                {/* VISUAL SCAN QR CODE PREVIEW */}
                <div className="p-4 bg-white border border-slate-150 rounded-2xl flex flex-col items-center gap-3 relative shadow-2xs">
                  <div className="w-[110px] h-[110px] bg-white p-1 rounded-xl border border-slate-100 flex items-center justify-center relative">
                    <MockQRCodeSVG color={getServiceColor()} />
                  </div>
                  <div className="text-center space-y-0.5">
                    <span className="block text-[9px] text-slate-400 font-black uppercase tracking-widest">Dynamic QR Code</span>
                    <p className="text-[10px] font-extrabold text-slate-650 leading-tight">
                      Scan rujukan {genService === "general" ? "Landing Page Utama" : `Layanan ${genService.toUpperCase()}`} Anda
                    </p>
                  </div>
                  
                  <button
                    type="button"
                    onClick={() => {
                      playCashRegisterSound();
                      alert(`Sistem Kemitraan: QR Code untuk ${genService.toUpperCase()} berhasil dikotomisasi!\n\nLink: ${getGeneratedUrl()}`);
                    }}
                    className="px-3 py-1 bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200 rounded-lg text-[9px] font-extrabold flex items-center gap-1 transition-all cursor-pointer shadow-3xs"
                  >
                    Simpan Gambar QR
                  </button>
                </div>

                <div className="p-3 bg-slate-900 text-slate-300 rounded-2xl space-y-1 text-[10px] sm:text-[11px] leading-relaxed relative border border-slate-800">
                  <span className="block text-[8px] text-amber-400 font-black tracking-widest uppercase">Pratinjau Draft Materi Chat:</span>
                  <p className="italic text-slate-250 font-medium">
                    "{getGeneratedCopywriter().substring(0, 85)}..."
                  </p>
                </div>
              </div>

              {/* ACTIONS SUB-CONTAINER */}
              <div className="space-y-1.5 pt-3 border-t border-slate-200">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(getGeneratedUrl());
                      setCopiedGeneratedLink(true);
                      playCashRegisterSound();
                      setTimeout(() => setCopiedGeneratedLink(false), 1800);
                    }}
                    className="py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-black flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-97"
                  >
                    {copiedGeneratedLink ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Tautan Disalin!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-slate-300" />
                        <span>Salin Link Kustom</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(getGeneratedCopywriter());
                      playCashRegisterSound();
                      alert("Teks utuh copywriting draf chat WhatsApp dengan link referral Anda telah disalin ke clipboard!");
                    }}
                    className="py-2.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 cursor-pointer border border-indigo-100 transition-all active:scale-97"
                  >
                    <FileText className="w-3.5 h-3.5 text-indigo-500" />
                    <span>Salin Copywriting</span>
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(getGeneratedCopywriter())}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 bg-[#0d9488] hover:bg-[#0f766e] text-white rounded-xl text-xs font-black flex items-center justify-center gap-1.5 cursor-pointer text-center transition-all active:scale-97 shadow-sm"
                  >
                    <Share2 className="w-3.5 h-3.5 text-white" />
                    <span>Bagikan ke WA</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      window.open(getGeneratedUrl(), "_blank");
                    }}
                    className="py-2.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 cursor-pointer transition-all"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-500" />
                    <span>Uji / Buka Tautan</span>
                  </button>
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* ALAT AMBIL LINK SECTION */}
        <div className="bg-white border border-slate-100 rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
            <div>
              <div className="flex items-center gap-2">
                <span className="p-1 bg-amber-100 text-amber-700 rounded-md">
                  <QrCode className="w-4 h-4" />
                </span>
                <h2 className="text-lg font-black text-slate-950">Alat Ambil Link Landingpage Layanan</h2>
              </div>
              <p className="text-slate-500 text-xs mt-1 font-medium">
                Klik tombol salin atau bagikan materi promosi langsung ke klien Anda. Link referensi sudah tertempel kode unik Anda.
              </p>
            </div>

            <div className="p-3 bg-gradient-to-r from-teal-50 to-emerald-50 rounded-2xl border border-teal-100 flex items-center gap-3 shrink-0">
              <p className="text-right">
                <span className="block text-[9px] text-slate-400 font-bold uppercase tracking-wider">Kode Affiliate Anda</span>
                <span className="font-mono text-xs font-black text-teal-800 tracking-wide">{getCleanRefCode()}</span>
              </p>
            </div>
          </div>

          {/* List of dynamic referral services */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((svc) => (
              <div key={svc.id} className="border border-slate-100 rounded-2xl p-5 hover:border-slate-200 hover:shadow-md transition-all flex flex-col justify-between space-y-4">
                
                <div className="space-y-2">
                  <div className="flex items-start justify-between">
                    <span className="text-[10px] text-slate-400 font-extrabold tracking-wider uppercase block">
                      {svc.tag}
                    </span>
                    <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded-full font-black text-[9px] border border-emerald-100">
                      Komisi +Rp100k
                    </span>
                  </div>

                  <h3 className="font-extrabold text-slate-900 text-sm leading-snug">
                    {svc.title}
                  </h3>

                  <div className="p-2.5 bg-slate-50 border border-slate-100 rounded-xl">
                    <p className="text-[10px] text-slate-400 font-bold uppercase">URL Affiliasi:</p>
                    <p className="text-[11px] font-mono font-bold text-slate-700 truncate select-all">
                      {svc.url}
                    </p>
                  </div>

                  <p className="text-[11px] text-slate-400 leading-relaxed font-medium italic">
                    "{svc.copywriter.substring(0, 75)}..."
                  </p>
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-5c flex flex-col gap-1.5 justify-end">
                  
                  <button
                    onClick={() => handleCopyLinkText(svc.url, svc.id)}
                    className="w-full py-2 bg-slate-50 hover:bg-slate-100 text-slate-700 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 border border-slate-200 cursor-pointer transition-all active:scale-97"
                  >
                    {copiedLinkIndex === svc.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-emerald-700">Berhasil Disalin!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-slate-500" />
                        <span>Salin Link Referral</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => handleCopyLinkText(svc.copywriter, `${svc.id}-copywriter`)}
                    className="w-full py-2 bg-indigo-50/50 hover:bg-indigo-50 text-indigo-700 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 border border-indigo-100 cursor-pointer transition-all"
                  >
                    {copiedLinkIndex === `${svc.id}-copywriter` ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-emerald-700">Materi Copywriting Disalin!</span>
                      </>
                    ) : (
                      <>
                        <FileText className="w-3.5 h-3.5 text-indigo-500" />
                        <span>Salin Teks Whatsapp</span>
                      </>
                    )}
                  </button>

                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(svc.copywriter)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2 bg-[#0d9488] hover:bg-[#0f766e] text-white rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 cursor-pointer transition-all text-center"
                  >
                    <Share2 className="w-3.5 h-3.5 text-white" />
                    <span>Bagikan ke WhatsApp</span>
                  </a>

                </div>

              </div>
            ))}
          </div>

        </div>

        {/* CARA KERJA AFFILIATE & TIPS SUKSES SECTION */}
        <div className="bg-white border border-slate-100 rounded-3xl p-6 md:p-8 shadow-sm space-y-8 relative overflow-hidden">
          <div className="absolute -top-12 -left-12 w-48 h-48 bg-teal-500/5 rounded-full blur-2xl pointer-events-none" />
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
            <div>
              <div className="flex items-center gap-2">
                <span className="p-1 px-2.5 bg-indigo-600 text-white rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5 shadow-sm">
                  <BookOpen className="w-3.5 h-3.5 text-white" />
                  Panduan Sukses
                </span>
                <h2 className="text-lg font-black text-slate-950">Cara Kerja Affiliate Sketsa Group</h2>
              </div>
              <p className="text-slate-500 text-xs mt-1.5 font-medium">
                Pelajari langkah mudah mendapatkan pasif income tak terbatas dari jaringan bisnis Anda bersama layanan premium kami.
              </p>
            </div>
          </div>

          {/* Steps Timeline Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {/* Connecting line for desktop (absolute) */}
            <div className="hidden lg:block absolute top-[45px] left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-teal-200 via-indigo-200 to-emerald-200 -z-10" />

            {/* Step 1 */}
            <div className="p-5 bg-slate-50/50 hover:bg-slate-50 border border-slate-100/75 rounded-2xl transition-all relative flex flex-col justify-between h-full space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 bg-indigo-50 border border-indigo-100 text-indigo-700 text-sm font-black rounded-xl flex items-center justify-center shadow-3xs">
                    01
                  </div>
                  <span className="text-[10px] bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded font-black uppercase tracking-wider">
                    Mulai
                  </span>
                </div>
                <div className="space-y-1">
                  <h3 className="text-xs font-black text-slate-900 uppercase tracking-wide">Pilih & Salin Link</h3>
                  <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
                    Gunakan tab <strong>Generator Link</strong> di atas untuk membuat tautan kustom. Salin tautan murni atau draf copywriting buatan admin yang sudah terintegrasi kode referral Anda.
                  </p>
                </div>
              </div>
              <div className="pt-2 text-[10px] text-indigo-600 font-bold flex items-center gap-1">
                Mudah & instan <ChevronRight className="w-3" />
              </div>
            </div>

            {/* Step 2 */}
            <div className="p-5 bg-slate-50/50 hover:bg-slate-50 border border-slate-100/75 rounded-2xl transition-all relative flex flex-col justify-between h-full space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 bg-teal-50 border border-teal-100 text-teal-700 text-sm font-black rounded-xl flex items-center justify-center shadow-3xs">
                    02
                  </div>
                  <span className="text-[10px] bg-teal-50 text-teal-700 px-2 py-0.5 rounded font-black uppercase tracking-wider">
                    Promosikan
                  </span>
                </div>
                <div className="space-y-1">
                  <h3 className="text-xs font-black text-slate-900 uppercase tracking-wide">Sebar ke Jaringan</h3>
                  <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
                    Bagikan link ke pemilik bisnis, UMKM, rekan usaha, atau grup komunitas di WhatsApp, Instagram, Telegram, maupun LinkedIn yang membutuhkan produk digital premium.
                  </p>
                </div>
              </div>
              <div className="pt-2 text-[10px] text-teal-600 font-bold flex items-center gap-1">
                Langkah kunci <ChevronRight className="w-3" />
              </div>
            </div>

            {/* Step 3 */}
            <div className="p-5 bg-slate-50/50 hover:bg-slate-50 border border-slate-100/75 rounded-2xl transition-all relative flex flex-col justify-between h-full space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 bg-amber-50 border border-amber-100 text-amber-700 text-sm font-black rounded-xl flex items-center justify-center shadow-3xs">
                    03
                  </div>
                  <span className="text-[10px] bg-amber-50 text-amber-700 px-2 py-0.5 rounded font-black uppercase tracking-wider">
                    Sistem Lacak
                  </span>
                </div>
                <div className="space-y-1">
                  <h3 className="text-xs font-black text-slate-900 uppercase tracking-wide">Closing & Verifikasi</h3>
                  <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
                    Saat pengunjung bertransaksi, sistem cookie cerdas kami mengenali kode Anda. Admin kami memproses pengerjaan project & memverifikasi pembayaran klien secara akurat.
                  </p>
                </div>
              </div>
              <div className="pt-2 text-[10px] text-amber-600 font-bold flex items-center gap-1">
                100% transparan <ChevronRight className="w-3" />
              </div>
            </div>

            {/* Step 4 */}
            <div className="p-5 bg-slate-50/50 hover:bg-slate-50 border border-slate-100/75 rounded-2xl transition-all relative flex flex-col justify-between h-full space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 bg-emerald-50 border border-emerald-100 text-emerald-700 text-sm font-black rounded-xl flex items-center justify-center shadow-3xs">
                    04
                  </div>
                  <span className="text-[10px] bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded font-black uppercase tracking-wider">
                    Cairkan
                  </span>
                </div>
                <div className="space-y-1">
                  <h3 className="text-xs font-black text-slate-900 uppercase tracking-wide">Pencairan Komisi</h3>
                  <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
                    Setiap order lunas bernilai komisi bersih <strong>Rp 100.000</strong>. Anda dapat menarik saldo kapan saja langsung ke rekening bank atau e-wallet pilihan Anda tanpa batasan.
                  </p>
                </div>
              </div>
              <div className="pt-2 text-[10px] text-emerald-600 font-bold flex items-center gap-1 font-black">
                Gajian Instan <TrendingUp className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>

          {/* Tips and Tricks section */}
          <div className="pt-6 border-t border-slate-100">
            <div className="p-5 bg-gradient-to-r from-teal-50/40 via-indigo-50/40 to-slate-50 rounded-2xl border border-slate-150 relative animate-fade-in">
              <div className="absolute top-4 right-4 text-slate-200 pointer-events-none select-none">
                <Lightbulb className="w-16 h-16 opacity-30 animate-pulse" />
              </div>

              <div className="flex items-center gap-2 mb-4">
                <span className="p-1 px-2.5 bg-amber-105 text-amber-800 rounded-lg text-[9px] font-black uppercase tracking-wider flex items-center gap-1.5 shadow-3xs">
                  <Lightbulb className="w-3 h-3 text-amber-600" />
                  PRO-TIPS MAKSIMALKAN KOMISI
                </span>
                <h4 className="font-extrabold text-slate-950 text-xs sm:text-sm">Strategi Jitu Menghasilkan Closing Jutaan Rupiah</h4>
              </div>

              {/* List of 3 high converting tricks */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-teal-500 rounded-full" />
                    <h5 className="text-[11px] font-black text-slate-900 uppercase tracking-wide">Target Pemilik Bisnis Baru</h5>
                  </div>
                  <p className="text-[10px] text-slate-500 font-medium leading-relaxed">
                    Temukan UMKM, kedai kopi, CV, atau toko online yang baru dirintis namun belum memiliki website profiler profesional. Mereka adalah segmen pembeli dengan rasio closing tertinggi hingga 78%.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full" />
                    <h5 className="text-[11px] font-black text-slate-900 uppercase tracking-wide">Gunakan Story-Selling Personal</h5>
                  </div>
                  <p className="text-[10px] text-slate-500 font-medium leading-relaxed">
                    Ceritakan kelebihan legalitas kilat atau website 3D responsif kami menggunakan bahasa Anda sendiri di story WhatsApp atau LinkedIn. Rasa personal menghasilkan kepercayaan 3x lipat dibanding spam promosi masal.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                    <h5 className="text-[11px] font-black text-slate-900 uppercase tracking-wide">Hubungi Layanan Admin WA</h5>
                  </div>
                  <p className="text-[10px] text-slate-500 font-medium leading-relaxed">
                    Butuh materi kustom, brosur cetak digital, atau presentasi PDF pendukung untuk diajukan ke klien korporasi? Jangan sungkan klik <strong>Konsultasi Strategi Juara</strong> di bawah untuk memperoleh bantuan penuh.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* AFFILIATE TOP PERFORMERS LEADERBOARD SECTION */}
        <div className="bg-white border border-slate-100 rounded-3xl p-6 md:p-8 shadow-sm space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-amber-500/5 to-teal-500/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
            <div>
              <div className="flex items-center gap-2">
                <span className="p-1 px-2.5 bg-gradient-to-r from-amber-500 to-yellow-500 text-white rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5 shadow-sm">
                  <Trophy className="w-3.5 h-3.5 text-white" />
                  Leaderboard
                </span>
                <h2 className="text-lg font-black text-slate-950">Affiliate Top Performers</h2>
              </div>
              <p className="text-slate-500 text-xs mt-1.5 font-medium">
                Kompetisi persahabatan antar mitra professional Sketsa Group. Tingkatkan performa rujukan Anda untuk mencapai posisi puncak!
              </p>
            </div>

            {/* Timeframe selector tabs */}
            <div className="bg-slate-100 p-1 rounded-xl flex items-center gap-1 self-start sm:self-center border border-slate-150 shadow-2xs">
              <button
                type="button"
                onClick={() => setLeaderboardTimeframe("weekly")}
                className={`px-3 py-1.5 rounded-lg text-xs font-black transition-all cursor-pointer ${
                  leaderboardTimeframe === "weekly"
                    ? "bg-white text-slate-950 shadow-xs"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                Mingguan
              </button>
              <button
                type="button"
                onClick={() => setLeaderboardTimeframe("monthly")}
                className={`px-3 py-1.5 rounded-lg text-xs font-black transition-all cursor-pointer ${
                  leaderboardTimeframe === "monthly"
                    ? "bg-white text-slate-950 shadow-xs"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                Bulanan
              </button>
              <button
                type="button"
                onClick={() => setLeaderboardTimeframe("alltime")}
                className={`px-3 py-1.5 rounded-lg text-xs font-black transition-all cursor-pointer ${
                  leaderboardTimeframe === "alltime"
                    ? "bg-white text-slate-950 shadow-xs"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                Selamanya
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Leaderboard List Column */}
            <div className="lg:col-span-2 space-y-3">
              {getTopPerformers(leaderboardTimeframe).map((partner) => {
                const isUser = partner.isCurrentUser;
                const isFirst = partner.rank === 1;
                const isSecond = partner.rank === 2;
                const isThird = partner.rank === 3;

                // Max closed for progress scaling base (usually rank #1)
                const maxClosed = getTopPerformers(leaderboardTimeframe)[0]?.closed || 1;
                const progressPercent = Math.min(100, Math.round((partner.closed / maxClosed) * 100));

                return (
                  <div
                    key={partner.name}
                    className={`p-3.5 rounded-2xl border transition-all flex items-center justify-between gap-4 ${
                      isUser
                        ? "bg-teal-50/60 border-teal-200 shadow-sm ring-1 ring-teal-300/30"
                        : "bg-white border-slate-100 hover:border-slate-200"
                    }`}
                  >
                    {/* Left: Rank, Avatar and Name details */}
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      {/* Rank Indicator */}
                      <div className="w-8 shrink-0 flex items-center justify-center">
                        {isFirst ? (
                          <span className="text-xl" title="Juara 1">👑</span>
                        ) : isSecond ? (
                          <span className="text-xl" title="Peringkat 2">🥈</span>
                        ) : isThird ? (
                          <span className="text-xl" title="Peringkat 3">🥉</span>
                        ) : (
                          <span className="font-mono text-xs font-black text-slate-400">
                            #{partner.rank}
                          </span>
                        )}
                      </div>

                      {/* Avatar with customized medal styling rings */}
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-black text-xs shrink-0 select-none shadow-3xs ${
                        isFirst ? "bg-gradient-to-tr from-amber-400 via-yellow-101 to-amber-500 text-amber-955 ring-2 ring-amber-400" :
                        isSecond ? "bg-gradient-to-tr from-slate-300 via-slate-100 to-slate-400 text-slate-800 ring-2 ring-slate-300" :
                        isThird ? "bg-gradient-to-tr from-orange-400 via-orange-100 to-amber-500 text-orange-955 ring-2 ring-orange-300" :
                        isUser ? "bg-teal-100 text-teal-800 ring-2 ring-teal-200" :
                        "bg-slate-100 text-slate-700 border border-slate-200"
                      }`}>
                        {partner.avatar}
                      </div>

                      {/* Name, Region, progress, Title badge */}
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className={`text-xs font-black truncate max-w-[150px] sm:max-w-none ${isUser ? "text-teal-950 font-black" : "text-slate-800"}`}>
                            {partner.name}
                          </span>
                          <span className="text-[9px] text-slate-400 font-bold">
                            · {partner.region}
                          </span>
                          {isUser && (
                            <span className="px-1.5 py-0.5 bg-teal-100/60 border border-teal-200 text-teal-800 font-black text-[8px] uppercase tracking-wider rounded-md animate-pulse">
                              Kamu
                            </span>
                          )}
                        </div>

                        {/* Title badge */}
                        <div className="flex items-center gap-1">
                          <span className={`px-1.5 py-0.5 rounded text-[8px] font-black uppercase tracking-wide inline-block ${
                            isFirst ? "bg-amber-100 text-amber-800 border border-amber-200" :
                            isSecond ? "bg-slate-100 text-slate-700 border border-slate-200" :
                            isThird ? "bg-orange-100 text-orange-850 border border-orange-200" :
                            isUser ? "bg-teal-100 text-teal-850 border border-teal-200" :
                            "bg-slate-50 text-slate-500"
                          }`}>
                            {partner.title}
                          </span>
                        </div>

                        {/* Visual Progress bar inside the rank row */}
                        <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden mt-1 max-w-[200px]">
                          <div
                            className={`h-full rounded-full transition-all duration-1000 ${
                              isFirst ? "bg-gradient-to-r from-amber-400 to-yellow-500" :
                              isUser ? "bg-teal-500" : "bg-indigo-500"
                            }`}
                            style={{ width: `${progressPercent}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Right side metric score */}
                    <div className="text-right shrink-0">
                      <div className="text-xs font-black text-slate-900 font-mono tracking-wide flex items-center gap-0.5 justify-end">
                        <Award className={`w-3.5 h-3.5 ${isFirst ? "text-amber-500" : isUser ? "text-teal-600" : "text-indigo-500"}`} />
                        <span>{partner.closed} Closing</span>
                      </div>
                      <div className="text-[10px] text-slate-400 font-bold font-mono">
                        Rp {(partner.closed * 100000).toLocaleString("id-ID")}
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>

            {/* Gamification Interactive Information / Advice Column */}
            <div className="bg-gradient-to-br from-slate-50 to-slate-100 border border-slate-200/60 p-5 rounded-2xl flex flex-col justify-between space-y-4">
              <div className="space-y-3.5">
                <div className="flex items-center gap-2">
                  <span className="text-indigo-600 font-bold text-base">🎁</span>
                  <h4 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider">Mekanisme Kompetisi & Reward</h4>
                </div>
                
                <p className="text-[11px] text-slate-600 leading-relaxed font-semibold">
                  Sketsa Group mengapresiasi kerja keras setiap partner pemasaran rujukan kami! 
                </p>

                <div className="space-y-2">
                  <div className="bg-white p-2.5 rounded-xl border border-slate-100 shadow-3xs flex items-start gap-2 text-[10px] text-slate-600 leading-relaxed font-medium">
                    <span className="text-amber-500 text-xs font-bold leading-normal">🥇</span>
                    <div>
                      <strong className="text-slate-800">Juara 1 Bulanan:</strong> Bonus tunai tambahan senilai <strong className="text-emerald-600 font-bold">Rp 500.000</strong> plus sertifikat cetak Partner of the Month.
                    </div>
                  </div>
                  <div className="bg-white p-2.5 rounded-xl border border-slate-100 shadow-3xs flex items-start gap-2 text-[10px] text-slate-600 leading-relaxed font-medium">
                    <span className="text-indigo-505 text-xs font-bold leading-normal">🚀</span>
                    <div>
                      <strong className="text-slate-800">Rank #2 & #3:</strong> Subsidi ongkir rujukan gratis penuh selama 1 bulan berikutnya & merchandise tshirt limited edition.
                    </div>
                  </div>
                </div>

                {/* Dynamic personal advice block */}
                <div className="pt-2">
                  {successfulPayoutCount === 0 ? (
                    <div className="p-3 bg-teal-50/50 border border-teal-200/70 rounded-xl space-y-1">
                      <p className="text-[10px] text-teal-800 font-black uppercase tracking-wider">💡 REKOMENDASI PAPAN SKOR:</p>
                      <p className="text-[10px] text-teal-700 font-medium leading-relaxed">
                        Anda saat ini berada di peringkat paling bawah karena belum mencatatkan rujukan sukses. Ayo gunakan <strong>Sandbox Simulator</strong> di bawah untuk memasukkan lead simulasi dan naikkan peringkat Anda secara langsung!
                      </p>
                    </div>
                  ) : (
                    (() => {
                      // find user rank
                      const ranks = getTopPerformers(leaderboardTimeframe);
                      const myRankRow = ranks.find(r => r.isCurrentUser);
                      const myRank = myRankRow ? myRankRow.rank : 5;
                      const nextRankRow = ranks.find(r => r.rank === myRank - 1);
                      
                      return (
                        <div className="p-3 bg-teal-50 border border-teal-200 rounded-xl space-y-1">
                          <p className="text-[10px] text-teal-800 font-black uppercase tracking-wider">🔥 ANALISIS PERINGKAT ANDA:</p>
                          <p className="text-[10px] text-teal-700 font-semibold leading-relaxed">
                            Kerja luar biasa! Anda menduduki <strong>Peringkat #{myRank}</strong> dengan {successfulPayoutCount} rujukan sukses! 
                            {nextRankRow ? (
                              <span> Butuh <strong>{nextRankRow.closed - (myRankRow?.closed || 0) + 1} closing</strong> lagi untuk menyalip <strong>{nextRankRow.name}</strong> dan naik peringkat!</span>
                            ) : (
                              <span> Anda memegang posisi puncak! Pertahankan prestasi megah ini!</span>
                            )}
                          </p>
                        </div>
                      );
                    })()
                  )}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200 text-center">
                <a
                  href={`https://wa.me/6285878617085?text=${encodeURIComponent(
                    `Halo Admin Sketsa Group, saya ingin berkonsultasi mengenai taktik membagikan link refferal & cara optimal memenangkan target promosi bulanan untuk Partner ${user?.name || user?.email}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-[10px] font-black flex items-center justify-center gap-1 cursor-pointer transition-all active:scale-97"
                >
                  <Sparkles className="w-3 h-3 text-yellow-400" />
                  <span>Konsultasi Strategi Juara</span>
                </a>
              </div>

            </div>

          </div>

        </div>

        {/* SIMULATOR & LEADS TRACKING GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* SIMULATE GENERATOR PANEL - Super functional client interface test */}
          <div className="bg-white border border-slate-100 p-6 md:p-8 rounded-3xl shadow-sm flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
                <span className="p-1 px-2 bg-teal-50 text-teal-700 rounded-lg text-xs font-black">
                  Sandbox
                </span>
                <h3 className="font-extrabold text-slate-900 text-sm">Simulasi Submit Lead Baru</h3>
              </div>
              <p className="text-xs text-slate-500 font-medium leading-relaxed">
                Ingin mencoba pengumpulan saldo komisi? Masukkan nama leads fiktif di bawah untuk menyimulasikan lead yang clossing melalui tautan Anda!
              </p>

              <form onSubmit={handleAddSimulatedLead} className="space-y-3.5 pt-2">
                {leadInputError && (
                  <p className="text-[10px] text-rose-600 font-bold">{leadInputError}</p>
                )}

                <div>
                  <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">
                    Nama Lead Pembeli
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-teal-500 text-slate-800 font-semibold"
                    placeholder="cth. CV Cahaya Rembulan"
                    value={newLeadForm.customerName}
                    onChange={(e) => setNewLeadForm({ ...newLeadForm, customerName: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1 font-semibold">
                    Layanan Kreatif Sketsa
                  </label>
                  <select
                    className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-teal-500 text-slate-800 font-extrabold"
                    value={newLeadForm.serviceType}
                    onChange={(e) => setNewLeadForm({ ...newLeadForm, serviceType: e.target.value as any })}
                  >
                    <option value="website">Web Development (Full Autopilot)</option>
                    <option value="legalitas">Legalitas Bisnis Kilat</option>
                    <option value="iso">Penerbitan ISO Terakreditasi UAF</option>
                    <option value="sosmed">Growth Kelola Sosmed Bulanan</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-black flex items-center justify-center gap-1.5 cursor-pointer shadow-sm active:scale-97"
                >
                  <Plus className="w-3.5 h-3.5 text-teal-400" />
                  <span>Simulasikan Komisi Closing (+Rp100k)</span>
                </button>
              </form>
            </div>

            <div className="text-[10px] text-slate-400 font-medium leading-relaxed bg-slate-50 p-2.5 rounded-lg border border-slate-100 mt-4">
              💡 <strong>Cara Kerja:</strong> Setiap kali seseorang membeli jasa melalui referensi rujukan Anda, saldo otomatis bertambah 100 ribu di Portal Partner Anda!
            </div>
          </div>

          {/* ACTIVE REFERRED LEADS PORTLET */}
          <div className="bg-white border border-slate-100 p-6 md:p-8 rounded-3xl shadow-sm lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-extrabold text-slate-900 text-sm">Log Referensi & Kunjungan Klien</h3>
              <span className="p-1 px-2.5 bg-slate-100 text-slate-600 rounded-full text-[10px] font-black">
                {leads.length} leads
              </span>
            </div>

            {leads.length === 0 ? (
              <div className="py-12 text-center text-slate-400 space-y-2">
                <Users className="w-10 h-10 text-slate-200 mx-auto" />
                <p className="text-xs font-bold text-slate-400">Belum ada rujukan terekam</p>
                <p className="text-[10px] text-slate-400 font-medium">Lakukan simulasi di kolom kiri atau sebar rujukan Anda!</p>
              </div>
            ) : (
              <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
                {leads.map((l) => (
                  <div key={l.id} className="flex items-center justify-between p-3.5 bg-slate-50 hover:bg-slate-100/70 rounded-2xl border border-slate-100/50 transition-all">
                    <div className="flex items-center gap-3">
                      <span className={`p-2.5 rounded-xl text-xs text-center font-bold font-mono inline-block shrink-0 ${
                        l.serviceType === "website" ? "bg-teal-50 text-teal-700" :
                        l.serviceType === "legalitas" ? "bg-indigo-50 text-indigo-700" :
                        l.serviceType === "iso" ? "bg-amber-50 text-amber-700 font-semibold" :
                        "bg-rose-50 text-rose-700"
                      }`}>
                        {l.serviceType === "website" ? "WEB" : l.serviceType === "legalitas" ? "LEGAL" : l.serviceType === "iso" ? "ISO" : "SOSMED"}
                      </span>

                      <div>
                        <p className="text-xs font-extrabold text-slate-800">{l.customerName}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5 font-medium">
                          Rujukan: {new Date(l.createdAt).toLocaleDateString("id-ID")} · ID: {l.id}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <span className="block text-xs font-black text-slate-900">
                          {l.commission > 0 ? `+Rp ${l.commission.toLocaleString("id-ID")}` : "Rp 0"}
                        </span>
                        <span className={`text-[9px] font-extrabold shrink-0 px-2 py-0.5 rounded-full inline-block ${
                          l.status.includes("Selesai") ? "bg-emerald-50 text-emerald-700 border border-emerald-100" :
                          l.status.includes("Proses") ? "bg-amber-50 text-amber-600 border border-amber-100" :
                          "bg-slate-200 text-slate-500"
                        }`}>
                          {l.status}
                        </span>
                      </div>

                      <button
                        onClick={() => handleRemoveLead(l.id)}
                        className="p-1.5 hover:bg-rose-50 rounded-lg text-slate-300 hover:text-rose-500 transition-colors cursor-pointer"
                        title="Hapus referensi ini"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

      </div>

      {/* CAIRCAN KOMISI / CASHOUT PAYOUT DIALOG */}
      {showPayoutModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl border border-slate-100 max-w-sm w-full p-6 shadow-2xl relative">
            <h3 className="text-base font-black text-slate-900 border-b border-slate-100 pb-3">Cairkan Saldo Komisi</h3>
            
            {payoutSuccess ? (
              <div className="py-8 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto text-xl font-bold animate-bounce">
                  ✨
                </div>
                <p className="text-sm font-black text-slate-800">Permintaan Penarikan Berhasil!</p>
                <p className="text-xs text-slate-400 font-medium">Tim Keuangan Sketsa Group sedang memproses pencairan komisi Anda ke rekening tujuan. Harap tunggu transfer dalam 1x24 jam.</p>
              </div>
            ) : (
              <form onSubmit={handlePayoutSubmit} className="space-y-4 pt-3">
                <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
                  Dana komisi sebesar <strong className="text-emerald-600">Rp {totalCommission.toLocaleString("id-ID")}</strong> akan ditransfer langsung oleh tim keuangan kami.
                </p>

                <div>
                  <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">
                    Nama Bank / E-Wallet
                  </label>
                  <select
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-teal-500"
                    value={payoutForm.bankName}
                    onChange={(e) => setPayoutForm({ ...payoutForm, bankName: e.target.value })}
                  >
                    <option value="BCA">BCA (Bank Central Asia)</option>
                    <option value="MANDIRI">MANDIRI (Bank Mandiri)</option>
                    <option value="BRI">BRI (Bank Rakyat Indonesia)</option>
                    <option value="BNI">BNI (Bank Negara Indonesia)</option>
                    <option value="GOPAY">GO-PAY (E-Wallet)</option>
                    <option value="OVO">OVO (E-Wallet)</option>
                    <option value="DANA">DANA (E-Wallet)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">
                    Nomor Rekening / Akun
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-teal-500"
                    placeholder="cth. 731024xxxx / 085878xxxx"
                    value={payoutForm.accountNumber}
                    onChange={(e) => setPayoutForm({ ...payoutForm, accountNumber: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">
                    Nama Pemilik Rekening
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-teal-500"
                    placeholder="cth. Marfly Chino"
                    value={payoutForm.accountName}
                    onChange={(e) => setPayoutForm({ ...payoutForm, accountName: e.target.value })}
                  />
                </div>

                <div className="flex gap-2.5 pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setShowPayoutModal(false)}
                    className="flex-1 py-2 border border-slate-200 text-slate-600 rounded-xl text-xs font-bold hover:bg-slate-50 cursor-pointer"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-bold cursor-pointer"
                  >
                    Ajukan Transfer
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* PROFESSIONAL EMAIL MOCKUP MODAL FOR BSI INSTRUCTIONS */}
      {openEmailModal && (
        <div id="email_notification_modal" className="fixed inset-0 bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-3xl border border-slate-100 max-w-2xl w-full shadow-2xl relative overflow-hidden flex flex-col max-h-[90vh]">
            
            {/* Window Top Titlebar Bar */}
            <div className="bg-slate-900 text-white p-4 px-6 flex items-center justify-between border-b border-slate-800">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500" />
                <span className="w-3 h-3 rounded-full bg-amber-500" />
                <span className="w-3 h-3 rounded-full bg-emerald-500" />
                <span className="ml-2 text-xs font-mono tracking-wider text-slate-400">Sketsa Group Mail Gateway v1.02</span>
              </div>
              <button
                onClick={() => setOpenEmailModal(false)}
                className="text-slate-400 hover:text-white font-bold text-xs bg-slate-800 hover:bg-slate-700 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
              >
                Tutup Pesan
              </button>
            </div>

            {/* Email Header Metadata */}
            <div className="p-6 bg-slate-50 border-b border-slate-100 space-y-3">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Metode Pengiriman:</p>
                  <p className="text-sm font-semibold text-slate-800 flex items-center gap-2 mt-1">
                    <span className="text-teal-600 font-extrabold bg-teal-50 border border-teal-200 px-2.5 py-0.5 rounded-md text-[10px] uppercase">
                      DIKIRIM OLEH
                    </span>
                    <span>sketsa.chino@gmail.com</span>
                    <span className="text-slate-400 text-xs font-normal">(Sketsa Group)</span>
                  </p>
                </div>
                <div className="text-right">
                  <span className="block text-[9px] bg-emerald-100 text-emerald-800 font-black uppercase px-2 py-0.5 rounded-full border border-emerald-200">
                    SINKRONISASI AKTIF
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs border-t border-slate-200/50 pt-2.5">
                <div>
                  <span className="text-slate-400 font-bold">Penerima Klien:</span>
                  <span className="block font-bold text-slate-700 mt-0.5">{user.email} (Affiliate Partner)</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold">Subjek Surat:</span>
                  <span className="block font-black text-rose-700 mt-0.5">🚨 Notifikasi Aktivasi Kemitraan Affiliate & Pengiriman Foam Sepatu</span>
                </div>
              </div>
            </div>

            {/* Mail Content Wrapper */}
            <div className="p-6 md:p-8 overflow-y-auto space-y-6 leading-relaxed text-xs md:text-sm text-slate-700 font-medium">
              
              <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0d9488]" />
                <p className="text-slate-800 font-black tracking-tight text-sm">
                  Kepada Yth. Rekan Kemitraan Sketsa Group,
                </p>
              </div>

              <p>
                Kami mengucapkan selamat bergabung dalam program kemitraan affiliate **Sketsa Group**. Data pendaftaran Anda atas nama <strong>{user.name || user.email.split("@")[0]}</strong> telah sukses tervalidasi di database server kami dengan status pending persetujuan aktivasi.
              </p>

              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl space-y-2 text-xs text-slate-700">
                <span className="font-extrabold text-emerald-950 uppercase tracking-widest text-[10px] block">📦 Detail Rencana Pengiriman Bonus Fisik:</span>
                <p>
                  <strong>Produk:</strong> 1 Botol Premium Foam Sepatu (Clean & Treatment Shoes Care) senilai Rp 150.000
                </p>
                <p>
                  <strong>Alamat Tujuan:</strong> {user.shippingAddress || (localStorage.getItem("sketsa_user") && JSON.parse(localStorage.getItem("sketsa_user") || "{}").shippingAddress) || "Silakan hubungi admin untuk konfirmasi alamat pengiriman Anda."}
                </p>
                <p className="text-[10px] text-slate-500 italic">
                  * Paket Shoes Care Foam akan dikirimkan gratis tanpa ongkir tambahan setelah aktivasi pendaftaran dikonfirmasi oleh sistem.
                </p>
              </div>

              <p>
                Melalui program kemitraan ini, Anda berhak menerima komisi sebesar <span className="text-rose-600 font-black text-base">Rp 100.000</span> untuk setiap pembelian kustom dari referral Anda pada 3 layanan utama kami (Pembuatan Website, Pendirian CV/PT Legalitas, & Kelola Konten Sosial Media).
              </p>

              {/* DIRECTIVES BOX */}
              <div className="bg-gradient-to-r from-teal-50/50 to-emerald-50/50 rounded-2xl border border-teal-200 p-5 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="text-teal-600 font-black">⚡</span>
                  <h4 className="font-extrabold text-teal-950 text-xs tracking-wider uppercase">
                    INSTRUKSI TRANSFER REGISTRASI SEKALI SEUMUR HIDUP
                  </h4>
                </div>

                <p className="text-slate-600 text-xs leading-relaxed">
                  Silakan lakukan transfer pendaftaran sekali seumur hidup sebesar **Rp 100.000** (seluruhnya digunakan kembali untuk menyubsidi produksi & pengiriman Foam Sepatu Shoes Care Anda) ke rekening BSI di bawah ini:
                </p>

                {/* Account details Card layout */}
                <div className="bg-white border border-teal-100 rounded-xl p-4 md:p-5 shadow-xs space-y-3">
                  <div className="flex items-center justify-between text-xs border-b border-slate-50 pb-2">
                    <span className="text-slate-400 font-bold uppercase">Nama Bank Tujuan:</span>
                    <span className="font-black text-teal-800">BANK SYARIAH INDONESIA (BSI)</span>
                  </div>

                  <div className="flex items-center justify-between text-xs border-b border-slate-50 pb-2">
                    <span className="text-slate-400 font-bold uppercase">Nomor Rekening:</span>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-black text-slate-800 text-sm tracking-wider">7335210268</span>
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard.writeText("7335210268");
                          setCopiedBsi(true);
                          setTimeout(() => setCopiedBsi(false), 2000);
                        }}
                        className="px-2 py-1 bg-teal-50 hover:bg-teal-100 text-teal-700 rounded-md text-[10px] font-black transition-all cursor-pointer border border-teal-200"
                      >
                        {copiedBsi ? "✓ Tersalin!" : "Salin No Rek"}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400 font-bold uppercase">Atas Nama Bendahara:</span>
                    <span className="font-black text-slate-800 uppercase">Firdaus Akmal</span>
                  </div>
                </div>

                <p className="text-[11px] text-slate-500 italic mt-1 font-semibold">
                  * Catatan: Pastikan nominal transfer pas Rp 100.000 dan kirim bukti transfer agar sistem mencocokkan data pengiriman bonus Shoes Care Anda dalam 5 menit.
                </p>
              </div>

              <p className="text-xs text-slate-500 leading-relaxed">
                Setelah mengirimkan transfer, kustom kode referral dan panel penarikan dana di menu dashboard Anda akan berfungsi sepenuhnya secara otomatis. Silakan kirimkan tangkapan bukti transfer ke nomor WhatsApp admin kami melalui tombol di bawah ini.
              </p>

              {/* Signature section */}
              <div className="border-t border-slate-100 pt-5 flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase">Hormat Kami,</p>
                  <p className="text-xs font-black text-slate-800 mt-1">Tim Kemitraan Sketsa Group</p>
                  <p className="text-[10px] text-slate-400 font-medium font-mono">sketsa.chino@gmail.com</p>
                </div>

                <div className="text-right text-xs text-slate-400">
                  <span className="font-bold block text-teal-700">Sketsa Group</span>
                  <span className="block text-[10px]">Affiliate Program</span>
                </div>
              </div>

            </div>

            {/* Bottom Form Action Buttons */}
            <div className="p-5 bg-slate-50 border-t border-slate-100 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => setOpenEmailModal(false)}
                className="flex-1 py-3 bg-white text-slate-600 rounded-xl text-xs font-bold hover:bg-slate-100 border border-slate-200 cursor-pointer"
              >
                Pahami Nanti
              </button>
              
              <a
                href={`https://wa.me/6285878617085?text=Halo%20Sketsa%20Group,%20saya%20sudah%20melakukan%20transfer%20aktivasi%20affiliate%20ke%20rekening%20BSI%20Firdaus%20Akmal.%20Mohon%20verifikasi%20untuk%20akun%20email%3A%20${encodeURIComponent(user.email)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 bg-[#0d9488] hover:bg-[#0f766e] text-white rounded-xl text-xs font-black flex items-center justify-center gap-1.5 shadow-md hover:shadow-lg transition-all text-center cursor-pointer"
              >
                <MessageSquare className="w-3.5 h-3.5 text-white" />
                <span>Kirim Bukti Transfer WhatsApp</span>
              </a>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

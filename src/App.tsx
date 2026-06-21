import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { MessageSquare, MessageCircle, X, Smartphone, Layers, AlertCircle, ShoppingBag } from "lucide-react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Toast from "./components/Toast";
import {
  BerandaView,
  JasaWebsiteView,
  JasaLegalitasView,
  JasaSosmedView,
  JasaIsoView,
  PortofolioView,
  FAQView
} from "./components/LandingPages";
import ClientDashboard from "./components/ClientDashboard";
import AestheticAudioPlayer from "./components/AestheticAudioPlayer";
import { User, Order } from "./types";
import { smartFetch, localLogin, localGetOrders, localCreateOrder } from "./utils/db";

export default function App() {
  const [activeView, setActiveView] = useState<string>("home");
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [isAdminView, setIsAdminView] = useState<boolean>(false);
  const [ordersLoading, setOrdersLoading] = useState<boolean>(false);

  // Checkout modal states
  const [checkoutModal, setCheckoutModal] = useState<{
    isOpen: boolean;
    serviceType: "website" | "legalitas" | "sosmed" | "iso";
    packageName: string;
    price: number;
  }>({
    isOpen: false,
    serviceType: "website",
    packageName: "",
    price: 0
  });

  const [checkoutForm, setCheckoutForm] = useState({
    businessName: "",
    addressOrDomain: "",
    description: "",
    paymentMethod: "BCA_VIRTUAL"
  });

  const [checkoutSubmitting, setCheckoutFormSubmitting] = useState(false);
  const [checkoutError, setCheckoutError] = useState("");

  // Restore session from localStorage on startup
  useEffect(() => {
    const savedUser = localStorage.getItem("sketsa_user");
    if (savedUser) {
      try {
        const u = JSON.parse(savedUser);
        setUser(u);
        if (u.role === "admin") {
          setIsAdminView(true);
        }
      } catch (e) {
        console.error("Stale session storage:", e);
      }
    }
  }, []);

  // Sync orders from Express whenever current user is changed
  useEffect(() => {
    if (user) {
      fetchOrders();
    } else {
      setOrders([]);
    }
  }, [user]);

  const fetchOrders = async () => {
    if (!user) return;
    setOrdersLoading(true);
    try {
      const data = await smartFetch<{ orders: Order[] }>(
        `/api/orders?userId=${user.id}`,
        undefined,
        () => localGetOrders(user.id)
      );
      setOrders(data.orders || []);
    } catch (err) {
      console.error("Error loading account orders:", err);
    } finally {
      setOrdersLoading(false);
    }
  };

  const handleLogin = async (email: string) => {
    try {
      const data = await smartFetch<{ user: User }>(
        "/api/auth/login",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email })
        },
        () => localLogin(email)
      );
      setUser(data.user);
      localStorage.setItem("sketsa_user", JSON.stringify(data.user));
      if (data.user.role === "admin") {
        setIsAdminView(true);
      } else {
        setIsAdminView(false);
      }
    } catch (err) {
      console.error("Error on login callback:", err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("sketsa_user");
    setUser(null);
    setIsAdminView(false);
    setActiveView("home");
  };

  const handleNavigateHash = (view: string) => {
    setActiveView(view);
    window.location.hash = view;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Launch checkout popup
  const handleOpenCheckout = (
    serviceType: "website" | "legalitas" | "sosmed" | "iso",
    packageName: string,
    price: number
  ) => {
    setCheckoutModal({
      isOpen: true,
      serviceType,
      packageName,
      price
    });
    setCheckoutForm({
      businessName: "",
      addressOrDomain: serviceType === "website" ? "NamaSitus.com" : "",
      description: "",
      paymentMethod: "BCA_VIRTUAL"
    });
    setCheckoutError("");
  };

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkoutForm.businessName.trim()) {
      setCheckoutError("Nama Bisnis wajib diisi!");
      return;
    }
    
    // Check if client is logged in. If not, auto-create a persistent guest session for convenience!
    let currentUserId = user?.id;
    if (!user) {
      // Prompt they must sign in or register or we can auto-login them as guest!
      // To make the transition extremely smooth and user-friendly, we register them as 'guest@example.com'!
      setCheckoutFormSubmitting(true);
      try {
        const authData = await smartFetch<{ user: User }>(
          "/api/auth/login",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: "guest@example.com" })
          },
          () => localLogin("guest@example.com")
        );
        setUser(authData.user);
        localStorage.setItem("sketsa_user", JSON.stringify(authData.user));
        currentUserId = authData.user.id;
      } catch (err) {
        setCheckoutError("Gagal mempersiapkan sesi akun tamu.");
        setCheckoutFormSubmitting(false);
        return;
      }
    }

    setCheckoutFormSubmitting(true);
    try {
      const responseData = await smartFetch<{ order: Order }>(
        "/api/orders",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId: currentUserId,
            serviceType: checkoutModal.serviceType,
            packageName: checkoutModal.packageName,
            price: checkoutModal.price,
            businessName: checkoutForm.businessName,
            addressOrDomain: checkoutForm.addressOrDomain,
            description: checkoutForm.description || `Pemesanan ${checkoutModal.packageName}`,
            paymentMethod: checkoutForm.paymentMethod
          })
        },
        () => localCreateOrder({
          userId: currentUserId || "",
          serviceType: checkoutModal.serviceType,
          packageName: checkoutModal.packageName,
          price: checkoutModal.price,
          businessName: checkoutForm.businessName,
          addressOrDomain: checkoutForm.addressOrDomain,
          description: checkoutForm.description,
          paymentMethod: checkoutForm.paymentMethod
        })
      );

      setCheckoutModal({ ...checkoutModal, isOpen: false });
      // Refresh orders and route to dashboard to complete automatic payment test
      setActiveView("dashboard");
      window.location.hash = "dashboard";
      window.scrollTo({ top: 0, behavior: "smooth" });
      fetchOrders();
    } catch (err) {
      console.error("Checkout transaction error:", err);
      setCheckoutError("Kesalahan jaringan server atau pemrosesan database.");
    } finally {
      setCheckoutFormSubmitting(false);
    }
  };

  return (
    <div className="bg-slate-50 text-slate-800 antialiased overflow-x-hidden min-h-screen flex flex-col font-sans selection:bg-teal-600 selection:text-white">
      
      {/* Visual Navigation Header */}
      <Navbar
        user={user}
        activeView={activeView}
        onNavigate={handleNavigateHash}
        onLogout={handleLogout}
        isAdminView={isAdminView}
        setIsAdminView={setIsAdminView}
      />

      {/* Real-time floating alerts */}
      <Toast />

      {/* Main Single Page Layout Container */}
      <main className="pt-28 flex-grow">
        <div className="px-4 sm:px-6 lg:px-8 w-full max-w-7xl mx-auto">
          
          {activeView === "home" && <BerandaView onNavigate={handleNavigateHash} />}
          
          {activeView === "website" && (
            <JasaWebsiteView onNavigate={handleNavigateHash} onPickPackage={handleOpenCheckout} />
          )}
          
          {activeView === "legalitas" && (
            <JasaLegalitasView onNavigate={handleNavigateHash} onPickPackage={handleOpenCheckout} />
          )}

          {activeView === "iso" && (
            <JasaIsoView onNavigate={handleNavigateHash} onPickPackage={handleOpenCheckout} />
          )}
          
          {activeView === "sosmed" && (
            <JasaSosmedView onNavigate={handleNavigateHash} onPickPackage={handleOpenCheckout} />
          )}
          
          {activeView === "portfolio" && <PortofolioView onNavigate={handleNavigateHash} />}
          
          {activeView === "faq" && <FAQView />}
          
          {activeView === "dashboard" && (
            <ClientDashboard
              user={user}
              onLogin={handleLogin}
              onLogout={handleLogout}
              isAdminView={isAdminView}
              onRefreshOrders={fetchOrders}
              orders={orders}
            />
          )}

        </div>
      </main>

      {/* Checkout Modal Form Popup */}
      {checkoutModal.isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fade-in text-slate-800">
          <div className="bg-white rounded-3xl border border-teal-150 p-5 sm:p-7 max-w-lg w-full text-left shadow-2xl relative select-none">
            
            <button
              onClick={() => setCheckoutModal({ ...checkoutModal, isOpen: false })}
              className="absolute top-4 right-4 text-slate-400 hover:text-teal-600 p-1.5 hover:bg-teal-50 rounded-xl cursor-pointer transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-4">
              <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
                <ShoppingBag className="w-5 h-5 text-teal-600" />
                <h3 className="text-base sm:text-lg font-black text-slate-900">
                  Formulir Penagihan Otomatis
                </h3>
              </div>

              {checkoutError && (
                <div className="p-3 bg-rose-50 text-rose-700 rounded-xl text-xs font-bold flex items-center gap-2 border border-rose-200 animate-pulse">
                  <AlertCircle className="w-4.5 h-4.5 text-rose-500" />
                  <span>{checkoutError}</span>
                </div>
              )}

              <div className="bg-teal-50/50 border border-teal-100 p-3.5 rounded-2xl">
                <span className="text-[9px] text-teal-600 font-black uppercase tracking-widest block">
                  Layanan Dipilih
                </span>
                <p className="font-extrabold text-sm text-slate-900">{checkoutModal.packageName}</p>
                <div className="flex items-baseline justify-between mt-1">
                  <span className="text-xs text-slate-500 font-semibold">Harga Pokok</span>
                  <span className="font-mono text-sm font-black text-teal-600">
                    Rp{checkoutModal.price.toLocaleString("id-ID")}
                  </span>
                </div>
              </div>

              <form onSubmit={handleCheckoutSubmit} className="space-y-3.5">
                <div>
                  <label className="block text-[10px] font-black tracking-wider uppercase text-teal-700 mb-1">
                    Nama Bisnis / Perusahaan Merek
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Marfly Apparel Indonesia"
                    value={checkoutForm.businessName}
                    onChange={(e) => setCheckoutForm({ ...checkoutForm, businessName: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-teal-200/80 rounded-xl text-xs sm:text-sm text-slate-900 outline-none focus:ring-2 focus:ring-teal-500/10 focus:border-teal-500 placeholder:text-slate-400 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-black tracking-wider uppercase text-teal-700 mb-1">
                    {checkoutModal.serviceType === "website" ? "Rencana Domain Utama" : checkoutModal.serviceType === "iso" ? "Target Standar ISO / Alamat Kantor" : "Media Utama / Target Usaha"}
                  </label>
                  <input
                    type="text"
                    placeholder={checkoutModal.serviceType === "website" ? "Contoh: member.marfly.id" : checkoutModal.serviceType === "iso" ? "Contoh: ISO 9001 / Pekalongan" : "Contoh: Pekalongan / Jakarta"}
                    value={checkoutForm.addressOrDomain}
                    onChange={(e) => setCheckoutForm({ ...checkoutForm, addressOrDomain: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-teal-200/80 rounded-xl text-xs sm:text-sm text-slate-900 outline-none focus:ring-2 focus:ring-teal-500/10 focus:border-teal-500 placeholder:text-slate-400 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-black tracking-wider uppercase text-teal-700 mb-1">
                    Metode Pembayaran Otomatis
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setCheckoutForm({ ...checkoutForm, paymentMethod: "BCA_VIRTUAL" })}
                      className={`p-2.5 rounded-xl border text-xs font-bold transition-all text-center flex items-center justify-center gap-1 cursor-pointer ${
                        checkoutForm.paymentMethod === "BCA_VIRTUAL"
                          ? "bg-teal-600 border-teal-600 text-white font-black shadow-sm"
                          : "bg-slate-50 border-teal-100 hover:bg-teal-50/40 text-teal-700"
                      }`}
                    >
                      <span>BCA VA</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setCheckoutForm({ ...checkoutForm, paymentMethod: "QRIS_AUTO" })}
                      className={`p-2.5 rounded-xl border text-xs font-bold transition-all text-center flex items-center justify-center gap-1 cursor-pointer ${
                        checkoutForm.paymentMethod === "QRIS_AUTO"
                          ? "bg-teal-600 border-teal-600 text-white font-black shadow-sm"
                          : "bg-slate-50 border-teal-100 hover:bg-teal-50/40 text-teal-700"
                      }`}
                    >
                      <span>QRIS Auto</span>
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-black tracking-wider uppercase text-teal-700 mb-1">
                    Keterangan Tambahan (Pilihan)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Contoh: Ingin integrasi database seperti portal demo video."
                    value={checkoutForm.description}
                    onChange={(e) => setCheckoutForm({ ...checkoutForm, description: e.target.value })}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-teal-200/80 rounded-xl text-xs text-slate-900 outline-none focus:ring-2 focus:ring-teal-500/10 focus:border-teal-500 placeholder:text-slate-400 transition-all"
                  />
                </div>

                {!user && (
                  <p className="text-[10px] text-teal-600 leading-relaxed font-semibold italic text-center">
                    ℹ️ Mengklik proses akan otomatis membuat akun tamu dengan email **guest@example.com** secara instan.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={checkoutSubmitting}
                  className="w-full py-3 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-black text-xs shadow-md shadow-teal-600/10 transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  {checkoutSubmitting ? (
                    <span>Menerbitkan Faktur Tagihan...</span>
                  ) : (
                    <span>Terbitkan Faktur Tagihan</span>
                  )}
                </button>
              </form>
            </div>
            
          </div>
        </div>
      )}

      {/* Brand Footer */}
      <Footer onNavigate={handleNavigateHash} />

      {/* Floating fast consult button with real active animation triggers & pulse rings */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
        {/* Repeating alert banner that bounces with high priority */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 10 }}
          animate={{ 
            opacity: [0.9, 1, 0.9],
            y: [0, -4, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          className="mb-2 bg-slate-900 text-teal-400 font-mono text-[9px] font-black uppercase tracking-wider px-2.5 py-1 rounded-lg border border-[#0d9488]/30 shadow-md flex items-center gap-1.5 backdrop-blur-md"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
          <span>Online, Tanya Sesuatu?</span>
        </motion.div>

        <motion.a
          href="https://wa.me/6285878617085"
          target="_blank"
          rel="noopener noreferrer"
          className="relative px-5 py-3 bg-[#0d9488] hover:bg-[#0f766e] text-white rounded-full font-extrabold shadow-xl flex items-center gap-2 text-xs sm:text-sm selection:bg-teal-250 cursor-pointer"
          animate={{
            y: [0, -8, 0, -5, 0, 0],
            scale: [1, 1.04, 0.99, 1.02, 1, 1],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            repeatType: "loop",
            ease: "easeInOut",
          }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          {/* Constant glowing ripple/pulse ring */}
          <span className="absolute inset-0 rounded-full border-2 border-emerald-400/50 animate-ping opacity-60"></span>
          <MessageCircle className="w-5 h-5 text-white stroke-[2.5]" />
          <span>Konsultasi Cepat (Klik di Sini)</span>
        </motion.a>
      </div>

      {/* Floating Classy Saxophone & Jazz music controller widget */}
      <AestheticAudioPlayer />

    </div>
  );
}

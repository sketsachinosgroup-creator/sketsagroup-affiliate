import { User, Order, ProjectMilestone, MockEmailLog } from "../types";
import { db, auth } from "./firebase";
import { 
  collection, 
  doc, 
  getDoc, 
  setDoc, 
  getDocs, 
  query, 
  where, 
  updateDoc 
} from "firebase/firestore";
import { signInAnonymously } from "firebase/auth";

// Firestore execution types
export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

// Custom error structure conforming to our Zero-Trust Guidelines
export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
  }
}

// Robust error logging and tracking helper (3. Create error handlers)
export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid || null,
      email: auth.currentUser?.email || null,
      emailVerified: auth.currentUser?.emailVerified || null,
      isAnonymous: auth.currentUser?.isAnonymous || null,
      tenantId: auth.currentUser?.tenantId || null
    },
    operationType,
    path
  };
  console.error("Firestore Error Logged: ", JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Local storage fallback schema
export interface DatabaseSchema {
  users: User[];
  orders: Order[];
}

const DEFAULT_DB: DatabaseSchema = {
  users: [
    {
      id: "admin-id",
      email: "sketsa.chino@gmail.com",
      role: "admin",
      companyName: "Sketsa Group Admin",
      createdAt: new Date().toISOString(),
    },
    {
      id: "client-id-1",
      email: "client@example.com",
      role: "client",
      companyName: "Marfly Estetika",
      createdAt: new Date().toISOString(),
    }
  ],
  orders: [
    {
      id: "INV-6285",
      userId: "client-id-1",
      clientEmail: "client@example.com",
      serviceType: "website",
      packageName: "Full Scale Web Autopilot",
      price: 3500000,
      uniqueDigit: 99,
      totalPrice: 3500099,
      status: "UNPAID",
      createdAt: new Date().toISOString(),
      paymentMethod: "BCA_VIRTUAL",
      businessName: "Marfly Store Indonesia",
      addressOrDomain: "member.marfly.id",
      description: "Pembuatan dashboard member area untuk afiliasi reseller dan sinkronisasi pembayaran otomatis sesuai demo video member.marfly.id.",
      brief: {
        logoName: "Marfly ID",
        primaryColor: "#000000 (Black Minimalist)",
        instagramHandle: "@marfly.id",
        referenceUrl: "https://member.marfly.id",
        briefText: "Born from the street apparel brand. Ingin member area login, register affiliate bayar 99ribu, checkout kaos kaki, sweater, cargo pants.",
        businessType: "Fashion & Apparel E-Commerce",
        updatedAt: new Date().toISOString()
      },
      milestones: [
        { label: "Briefing & Analisis Kebutuhan", status: "active", updatedAt: new Date().toISOString() },
        { label: "Wireframing & Desain Feed Kreatif", status: "pending", updatedAt: new Date().toISOString() },
        { label: "Coding & Responsifitas Mobile-First", status: "pending", updatedAt: new Date().toISOString() },
        { label: "Integrasi Pelunasan & Live Launching", status: "pending", updatedAt: new Date().toISOString() }
      ]
    },
    {
      id: "INV-5120",
      userId: "client-id-1",
      clientEmail: "client@example.com",
      serviceType: "sosmed",
      packageName: "Growth Konten Bulanan",
      price: 2500000,
      uniqueDigit: 15,
      totalPrice: 2500015,
      status: "PAID",
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      paymentMethod: "QRIS_AUTO",
      businessName: "ToraniHouse Food",
      addressOrDomain: "toranihouse.id",
      description: "Pengelolaan feed Instagram bulanan dan penyuntingan klip video reels.",
      brief: {
        logoName: "Torani House",
        primaryColor: "#14a393 (Tosca Accent)",
        instagramHandle: "@toranihouse.id",
        briefText: "Foto-foto kuliner ikan segar, copywriting menggugah selera, posting seminggu 3 kali.",
        updatedAt: new Date().toISOString()
      },
      milestones: [
        { label: "Briefing & Analisis Kebutuhan", status: "done", updatedAt: new Date().toISOString() },
        { label: "Wireframing & Desain Feed Kreatif", status: "active", updatedAt: new Date().toISOString() },
        { label: "Coding & Responsifitas Mobile-First", status: "pending", updatedAt: new Date().toISOString() },
        { label: "Integrasi Pelunasan & Live Launching", status: "pending", updatedAt: new Date().toISOString() }
      ]
    }
  ]
};

// Initialize localStorage DB if empty
function loadLocalDb(): DatabaseSchema {
  const data = localStorage.getItem("sketsa_local_db");
  if (data) {
    try {
      return JSON.parse(data);
    } catch (e) {
      console.error("Local database parse error, resetting...", e);
    }
  }
  localStorage.setItem("sketsa_local_db", JSON.stringify(DEFAULT_DB));
  return DEFAULT_DB;
}

function saveLocalDb(db: DatabaseSchema) {
  localStorage.setItem("sketsa_local_db", JSON.stringify(db));
}

// Check if we are running in cPanel fallback/static mode or if fetch fails
export function isUsingStaticFallback(): boolean {
  return false; // Force server/firebase mode since Firestore is now active!
}

// Wrapper to automatically try server API, and fallback seamlessly on error/404/rejection
export async function smartFetch<T>(
  url: string,
  options?: RequestInit,
  fallbackAction?: () => T | Promise<T>
): Promise<T> {
  if (fallbackAction) {
    try {
      return await fallbackAction() as T;
    } catch (err) {
      console.warn("Direct Firestore execution fell back to local storage simulation due to offline state:", err);
    }
  }
  
  try {
    const response = await fetch(url, options);
    if (!response.ok) {
      throw new Error(`Server returned ${response.status}`);
    }
    return await response.json() as T;
  } catch (err) {
    if (fallbackAction) {
      return await fallbackAction() as T;
    }
    throw err;
  }
}

// Mock Email Service Functions
export async function sendMockThankYouEmail(email: string, name: string): Promise<MockEmailLog> {
  const mailId = "EMAIL-" + Math.floor(100000 + Math.random() * 900000);
  const emailLog: MockEmailLog = {
    id: mailId,
    to: email.trim().toLowerCase(),
    subject: "Selamat Bergabung & Instruksi Aktivasi Affiliate Sketsa Group 🚀",
    body: `Halo ${name || "Kemitraan"},\n\n` +
          `Terima kasih banyak telah melakukan pendaftaran sebagai mitra Affiliate resmi Sketsa Group! Kami sangat senang menyambut Anda di program kemitraan berkelanjutan kami.\n\n` +
          `Untuk mengaktifkan sistem link tracking kustom Anda dan mengklaim bonus fisik berupa:\n\n` +
          `🎁 PREMIUM FOAM BOOT/SHOES CARE (Clean & Treatment) senilai Rp 150.000 (dikirim gratis ke alamat rumah Anda)\n\n` +
          `Harap jalankan pembayaran registrasi satu kali (sekali seumur hidup) sebesar Rp 100.000 ke rekening resmi berikut:\n\n` +
          `🏦 Bank Syariah Indonesia (BSI)\n` +
          `💳 No. Rekening: 7335210268\n` +
          `👤 Atas Nama: Firdaus Akmal\n\n` +
          `Setelah transfer berhasil dilakukan, silakan lakukan konfirmasi instan via WhatsApp di wa.me/6285878617085 beserta bukti transfer. Akun affiliate Anda akan diaktivasi otomatis oleh tim administrasi Sketsa Group.\n\n` +
          `Dapatkan komisi tetap senilai Rp 100.000 dari setiap closing pesanan pembuatan website, pendirian legalitas PT/CV/PMA, penerbitan sertifikasi ISO, maupun jasa kelola sosial media bulanan.\n\n` +
          `Hormat kami,\n` +
          `Tim Administrasi Sketsa Group`,
    sentAt: new Date().toISOString()
  };

  try {
    await setDoc(doc(db, "mock_emails", mailId), emailLog);
  } catch (err) {
    console.error("Firestore mock_emails write failed: ", err);
  }

  // Backup locally
  try {
    const list = localStorage.getItem("sketsa_mock_emails");
    const emails: MockEmailLog[] = list ? JSON.parse(list) : [];
    emails.unshift(emailLog);
    localStorage.setItem("sketsa_mock_emails", JSON.stringify(emails));
  } catch (err) {
    console.error("Local storage mock_emails write failed: ", err);
  }

  console.log(`%c[MOCK EMAIL SERVICE] Email dispatched successfully to ${email}!`, "background: #0f172a; color: #34d399; padding: 4px; font-weight: bold;", emailLog);
  return emailLog;
}

export async function localGetMockEmails(email?: string): Promise<MockEmailLog[]> {
  const trimmedEmail = email?.trim().toLowerCase();
  try {
    let q = query(collection(db, "mock_emails"));
    if (trimmedEmail) {
      q = query(collection(db, "mock_emails"), where("to", "==", trimmedEmail));
    }
    const snap = await getDocs(q);
    const list: MockEmailLog[] = [];
    snap.forEach((d) => {
      list.push(d.data() as MockEmailLog);
    });
    if (list.length > 0) return list;
  } catch (err) {
    // offline/access error
  }

  const list = localStorage.getItem("sketsa_mock_emails");
  const emails: MockEmailLog[] = list ? JSON.parse(list) : [];
  if (trimmedEmail) {
    return emails.filter(m => m.to === trimmedEmail);
  }
  return emails;
}

// 1. Authenticate Affiliate pendaftaran in Firestore
export async function localRegisterAffiliate(name: string, whatsapp: string, email: string, shippingAddress?: string): Promise<{ user: User }> {
  const trimmedEmail = email.trim().toLowerCase();
  
  try {
    // 1. Sign in anonymously to get a legitimate firebase auth session
    if (!auth.currentUser) {
      await signInAnonymously(auth);
    }
    
    const uid = auth.currentUser?.uid || "aff-" + Math.floor(1000 + Math.random() * 9000);
    const isSpecialAdmin = trimmedEmail === "sketsa.chino@gmail.com";
    
    const affiliateUser: User = {
      id: uid,
      email: trimmedEmail,
      role: isSpecialAdmin ? "admin" : "client",
      companyName: name,
      name: name,
      whatsappNumber: whatsapp,
      shippingAddress: shippingAddress || "",
      hasPaidRegistration: isSpecialAdmin ? true : false,
      createdAt: new Date().toISOString(),
    };

    // Save to Firestore users collection
    await setDoc(doc(db, "users", uid), affiliateUser);
    
    // Backup to local DB too
    const localDb = loadLocalDb();
    const existingIndex = localDb.users.findIndex(u => u.email.toLowerCase() === trimmedEmail);
    if (existingIndex !== -1) {
      localDb.users[existingIndex] = affiliateUser;
    } else {
      localDb.users.push(affiliateUser);
    }
    saveLocalDb(localDb);

    // Trigger Mock Thank You email with BSI account details
    await sendMockThankYouEmail(trimmedEmail, name);

    return { user: affiliateUser };
  } catch (error) {
    console.error("Firestore register failed, using local simulation backup as fallback", error);
    // Local fallback persistence
    const localDb = loadLocalDb();
    let user = localDb.users.find((u) => u.email.toLowerCase() === trimmedEmail);
    if (!user) {
      const isSpecialAdmin = trimmedEmail === "sketsa.chino@gmail.com";
      user = {
        id: "aff-" + Math.floor(1000 + Math.random() * 9000),
        email: trimmedEmail,
        role: isSpecialAdmin ? "admin" : "client",
        companyName: name,
        name: name,
        whatsappNumber: whatsapp,
        shippingAddress: shippingAddress || "",
        hasPaidRegistration: isSpecialAdmin ? true : false,
        createdAt: new Date().toISOString(),
      };
      localDb.users.push(user);
    } else {
      user.name = name;
      user.whatsappNumber = whatsapp;
      user.companyName = name;
      user.shippingAddress = shippingAddress || user.shippingAddress || "";
    }
    saveLocalDb(localDb);

    // Trigger Mock Thank You email with BSI account details for local fallback as well
    await sendMockThankYouEmail(trimmedEmail, name);

    return { user };
  }
}

// 2. Client Login with Email with full Firestore Integration
export async function localLogin(email: string): Promise<{ user: User }> {
  const trimmedEmail = email.trim().toLowerCase();
  
  try {
    // Authenticate anonymously
    if (!auth.currentUser) {
      await signInAnonymously(auth);
    }

    const uid = auth.currentUser?.uid || "usr-" + Math.floor(1000 + Math.random() * 9000);
    const isSpecialAdmin = trimmedEmail === "sketsa.chino@gmail.com";
    
    const userDocRef = doc(db, "users", uid);
    const userDoc = await getDoc(userDocRef);
    
    let loggedInUser: User;
    
    if (userDoc.exists()) {
      loggedInUser = userDoc.data() as User;
    } else {
      loggedInUser = {
        id: uid,
        email: trimmedEmail,
        role: isSpecialAdmin ? "admin" : "client",
        companyName: isSpecialAdmin ? "Sketsa Group Admin" : trimmedEmail.split("@")[0].toUpperCase(),
        createdAt: new Date().toISOString(),
      };
      await setDoc(userDocRef, loggedInUser);
    }

    // Backup to local DB
    const localDb = loadLocalDb();
    const existingIndex = localDb.users.findIndex(u => u.email.toLowerCase() === trimmedEmail);
    if (existingIndex !== -1) {
      localDb.users[existingIndex] = loggedInUser;
    } else {
      localDb.users.push(loggedInUser);
    }
    saveLocalDb(localDb);

    return { user: loggedInUser };
  } catch (error) {
    console.error("Firestore automatic login authentication failed, falling back safely to local simulation.", error);
    const localDb = loadLocalDb();
    let user = localDb.users.find((u) => u.email.toLowerCase() === trimmedEmail);

    if (!user) {
      const isSpecialAdmin = trimmedEmail === "sketsa.chino@gmail.com";
      user = {
        id: "usr-" + Math.floor(1000 + Math.random() * 9000),
        email: trimmedEmail,
        role: isSpecialAdmin ? "admin" : "client",
        companyName: isSpecialAdmin ? "Sketsa Group Admin" : trimmedEmail.split("@")[0].toUpperCase(),
        createdAt: new Date().toISOString(),
      };
      localDb.users.push(user);
      saveLocalDb(localDb);
    }
    return { user };
  }
}

// 3. Fetch orders dynamically from Firestore or Local fallback
export async function localGetOrders(userId: string): Promise<{ orders: Order[] }> {
  try {
    // Identify current user's role by reading user document
    let userRole = "client";
    try {
      const userDoc = await getDoc(doc(db, "users", userId));
      if (userDoc.exists()) {
        userRole = (userDoc.data() as User).role;
      }
    } catch (_) {
      // Fallback to checking local user session
      const savedUser = localStorage.getItem("sketsa_user");
      if (savedUser) {
        userRole = JSON.parse(savedUser).role;
      }
    }

    let q;
    if (userRole === "admin") {
      // Admin reads everything and complies with rules
      q = collection(db, "orders");
    } else {
      // Regular user queries strictly their own orders (forces Secure List Queries compliance)
      q = query(collection(db, "orders"), where("userId", "==", userId));
    }

    const querySnapshot = await getDocs(q);
    const ordersList: Order[] = [];
    querySnapshot.forEach((docSnap) => {
      ordersList.push(docSnap.data() as Order);
    });

    // Synchronize to localStorage
    const localDb = loadLocalDb();
    if (userRole === "admin") {
      localDb.orders = ordersList;
    } else {
      const remaining = localDb.orders.filter(o => o.userId !== userId);
      localDb.orders = [...ordersList, ...remaining];
    }
    saveLocalDb(localDb);

    return { orders: ordersList };
  } catch (error) {
    console.error("Firestore orders fetch failed. Gracefully loading offline simulate database.", error);
    const localDb = loadLocalDb();
    const user = localDb.users.find(u => u.id === userId);
    if (!user) {
      return { orders: [] };
    }

    if (user.role === "admin") {
      return { orders: localDb.orders };
    } else {
      return { orders: localDb.orders.filter(o => o.userId === userId) };
    }
  }
}

// 4. Create invoice with durable cloud persistence in Firestore
export async function localCreateOrder(data: {
  userId: string;
  serviceType: "website" | "legalitas" | "sosmed";
  packageName: string;
  price: number;
  businessName: string;
  addressOrDomain?: string;
  description?: string;
  paymentMethod?: string;
}): Promise<{ order: Order }> {
  const localDb = loadLocalDb();
  const user = localDb.users.find(u => u.id === data.userId);
  const email = user ? user.email : "guest@example.com";

  const uniqueDigit = Math.floor(1 + Math.random() * 98);
  const totalPrice = data.price + uniqueDigit;
  const invoiceId = `INV-${Math.floor(1000 + Math.random() * 9000)}`;

  const newOrder: Order = {
    id: invoiceId,
    userId: data.userId,
    clientEmail: email,
    serviceType: data.serviceType,
    packageName: data.packageName,
    price: data.price,
    uniqueDigit,
    totalPrice,
    status: "UNPAID",
    createdAt: new Date().toISOString(),
    paymentMethod: data.paymentMethod || "BCA_TRANSFER",
    businessName: data.businessName,
    addressOrDomain: data.addressOrDomain || "Belum ditentukan",
    description: data.description || `Pemesanan paket ${data.packageName} untuk ${data.businessName}.`,
    brief: {
      logoName: data.businessName,
      briefText: "",
      updatedAt: new Date().toISOString()
    },
    milestones: [
      { label: "Briefing & Analisis Kebutuhan", status: "active", updatedAt: new Date().toISOString() },
      { label: "Wireframing & Desain Feed Kreatif", status: "pending", updatedAt: new Date().toISOString() },
      { label: "Coding & Responsifitas Mobile-First", status: "pending", updatedAt: new Date().toISOString() },
      { label: "Integrasi Pelunasan & Live Launching", status: "pending", updatedAt: new Date().toISOString() }
    ]
  };

  try {
    await setDoc(doc(db, "orders", invoiceId), newOrder);
  } catch (error) {
    console.error("Firestore create invoice failed, writing to local memory instead.", error);
  }

  // Backup to LocalStorage
  localDb.orders.unshift(newOrder);
  saveLocalDb(localDb);

  return { order: newOrder };
}

// 5. Update brief in Firestore
export async function localUpdateBrief(orderId: string, briefForm: {
  logoName?: string;
  primaryColor?: string;
  instagramHandle?: string;
  referenceUrl?: string;
  briefText?: string;
  businessType?: string;
}): Promise<{ success: boolean; order?: Order }> {
  try {
    const orderDocRef = doc(db, "orders", orderId);
    const orderDoc = await getDoc(orderDocRef);
    if (orderDoc.exists()) {
      const currentOrder = orderDoc.data() as Order;
      const updatedBrief = {
        logoName: briefForm.logoName || currentOrder.businessName,
        primaryColor: briefForm.primaryColor || "",
        instagramHandle: briefForm.instagramHandle || "",
        referenceUrl: briefForm.referenceUrl || "",
        briefText: briefForm.briefText || "",
        businessType: briefForm.businessType || "",
        updatedAt: new Date().toISOString()
      };
      
      await updateDoc(orderDocRef, {
        brief: updatedBrief,
        updatedAt: new Date().toISOString()
      });
      
      const refreshedDoc = await getDoc(orderDocRef);
      const updatedOrder = refreshedDoc.data() as Order;
      
      // Update local storage backup
      const localDb = loadLocalDb();
      const orderIndex = localDb.orders.findIndex(o => o.id === orderId);
      if (orderIndex !== -1) {
        localDb.orders[orderIndex] = updatedOrder;
        saveLocalDb(localDb);
      }
      return { success: true, order: updatedOrder };
    }
  } catch (error) {
    console.error("Firestore brief update failed, performing local database sync backup: ", error);
  }

  // Fallback
  const localDb = loadLocalDb();
  const orderIndex = localDb.orders.findIndex(o => o.id === orderId);
  if (orderIndex === -1) return { success: false };

  localDb.orders[orderIndex].brief = {
    logoName: briefForm.logoName || localDb.orders[orderIndex].businessName,
    primaryColor: briefForm.primaryColor || "",
    instagramHandle: briefForm.instagramHandle || "",
    referenceUrl: briefForm.referenceUrl || "",
    briefText: briefForm.briefText || "",
    businessType: briefForm.businessType || "",
    updatedAt: new Date().toISOString()
  };

  saveLocalDb(localDb);
  return { success: true, order: localDb.orders[orderIndex] };
}

// 6. Simulate automatic callback payment in Firestore
export async function localSimulatePayment(invoiceId: string): Promise<{ success: boolean; order?: Order }> {
  try {
    const orderDocRef = doc(db, "orders", invoiceId);
    const orderDoc = await getDoc(orderDocRef);
    if (orderDoc.exists()) {
      const order = orderDoc.data() as Order;
      order.status = "PAID";
      if (order.milestones && order.milestones.length >= 2) {
        order.milestones[0].status = "done";
        order.milestones[0].updatedAt = new Date().toISOString();
        order.milestones[1].status = "active";
        order.milestones[1].updatedAt = new Date().toISOString();
      }

      await setDoc(orderDocRef, order);
      
      // Update local storage
      const localDb = loadLocalDb();
      const orderIndex = localDb.orders.findIndex(o => o.id === invoiceId);
      if (orderIndex !== -1) {
        localDb.orders[orderIndex] = order;
        saveLocalDb(localDb);
      }
      return { success: true, order };
    }
  } catch (error) {
    console.error("Firestore payment simulate failed: ", error);
  }

  // Fallback
  const localDb = loadLocalDb();
  const orderIndex = localDb.orders.findIndex(o => o.id === invoiceId);
  if (orderIndex === -1) return { success: false };

  const order = localDb.orders[orderIndex];
  order.status = "PAID";
  if (order.milestones && order.milestones.length >= 2) {
    order.milestones[0].status = "done";
    order.milestones[0].updatedAt = new Date().toISOString();
    order.milestones[1].status = "active";
    order.milestones[1].updatedAt = new Date().toISOString();
  }

  localDb.orders[orderIndex] = order;
  saveLocalDb(localDb);
  return { success: true, order };
}

// 7. Update milestones in Firestore
export async function localUpdateMilestones(
  orderId: string,
  milestones: ProjectMilestone[],
  status?: "UNPAID" | "PAID" | "PROCESSING" | "DEVELOPMENT" | "COMPLETED"
): Promise<{ success: boolean; order?: Order }> {
  try {
    const orderDocRef = doc(db, "orders", orderId);
    const updates: any = {};
    if (milestones) updates.milestones = milestones;
    if (status) updates.status = status;
    
    await updateDoc(orderDocRef, updates);
    
    const refreshedDoc = await getDoc(orderDocRef);
    const updatedOrder = refreshedDoc.data() as Order;
    
    // Update local storage
    const localDb = loadLocalDb();
    const orderIndex = localDb.orders.findIndex(o => o.id === orderId);
    if (orderIndex !== -1) {
      localDb.orders[orderIndex] = updatedOrder;
      saveLocalDb(localDb);
    }
    return { success: true, order: refreshedDoc.data() as Order };
  } catch (error) {
    console.error("Firestore admin milestone update failed: ", error);
  }

  // Fallback
  const localDb = loadLocalDb();
  const orderIndex = localDb.orders.findIndex(o => o.id === orderId);
  if (orderIndex === -1) return { success: false };

  if (milestones) {
    localDb.orders[orderIndex].milestones = milestones;
  }
  if (status) {
    localDb.orders[orderIndex].status = status;
  }

  saveLocalDb(localDb);
  return { success: true, order: localDb.orders[orderIndex] };
}

// 8. Retrieve dynamic real-time KPI Stats from Firestore OR fallback
export async function localGetAdminStats() {
  try {
    const usersSnapshot = await getDocs(collection(db, "users"));
    let clientCount = 0;
    usersSnapshot.forEach((docSnap) => {
      const u = docSnap.data() as User;
      if (u.role !== "admin") clientCount++;
    });

    const ordersSnapshot = await getDocs(collection(db, "orders"));
    const ordersList: Order[] = [];
    ordersSnapshot.forEach((docSnap) => {
      ordersList.push(docSnap.data() as Order);
    });

    const totalOrders = ordersList.length;
    const paidOrders = ordersList.filter(o => o.status !== "UNPAID");
    const unpaidOrders = ordersList.filter(o => o.status === "UNPAID");

    const totalRevenue = paidOrders.reduce((sum, o) => sum + o.totalPrice, 0);
    const activeProjectsCount = ordersList.filter(o => o.status === "PAID" || o.status === "PROCESSING" || o.status === "DEVELOPMENT").length;

    return {
      totalClients: clientCount > 0 ? clientCount : 1,
      totalOrders,
      activeProjectsCount,
      totalRevenue,
      unpaidCount: unpaidOrders.length,
      paidCount: paidOrders.length
    };
  } catch (error) {
    console.error("Firestore stats calculation failed, yielding fallback local calculations.", error);
  }

  const localDb = loadLocalDb();
  const totalClients = localDb.users.filter(u => u.role !== "admin").length;
  const totalOrders = localDb.orders.length;
  const paidOrders = localDb.orders.filter(o => o.status !== "UNPAID");
  const unpaidOrders = localDb.orders.filter(o => o.status === "UNPAID");

  const totalRevenue = paidOrders.reduce((sum, o) => sum + o.totalPrice, 0);
  const activeProjectsCount = localDb.orders.filter(o => o.status === "PAID" || o.status === "PROCESSING" || o.status === "DEVELOPMENT").length;

  return {
    totalClients,
    totalOrders,
    activeProjectsCount,
    totalRevenue,
    unpaidCount: unpaidOrders.length,
    paidCount: paidOrders.length
  };
}

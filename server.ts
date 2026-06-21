import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";

const app = express();
const PORT = 3000;
const DB_PATH = path.join(process.cwd(), "data-store.json");

app.use(express.json());

// In-Memory Database structure with file persistence
interface ProjectMilestone {
  label: string;
  status: "pending" | "active" | "done";
  updatedAt: string;
}

interface OrderBrief {
  logoName?: string;
  primaryColor?: string;
  instagramHandle?: string;
  referenceUrl?: string;
  briefText?: string;
  businessType?: string;
  updatedAt?: string;
}

interface Order {
  id: string;
  userId: string;
  clientEmail: string;
  serviceType: "website" | "legalitas" | "sosmed";
  packageName: string;
  price: number;
  uniqueDigit: number;
  totalPrice: number;
  status: "UNPAID" | "PAID" | "PROCESSING" | "DEVELOPMENT" | "COMPLETED";
  createdAt: string;
  paymentMethod: string;
  businessName: string;
  addressOrDomain: string;
  description: string;
  brief?: OrderBrief;
  milestones: ProjectMilestone[];
}

interface User {
  id: string;
  email: string;
  role: "client" | "admin";
  companyName: string;
  createdAt: string;
}

interface Database {
  users: User[];
  orders: Order[];
}

// Initial Database Seeding
const defaultDb: Database = {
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

// Database Read/Write Utility
function loadDb(): Database {
  try {
    if (fs.existsSync(DB_PATH)) {
      const data = fs.readFileSync(DB_PATH, "utf-8");
      return JSON.parse(data);
    }
  } catch (err) {
    console.error("Error reading database file, using defaults:", err);
  }
  saveDb(defaultDb);
  return defaultDb;
}

function saveDb(data: Database) {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), "utf-8");
  } catch (err) {
    console.error("Error writing database file:", err);
  }
}

// Ensure database is initialized
loadDb();

// cPanel Static ZIP direct download helper endpoint
app.get("/sketsa-cpanel-ready.zip", (req, res) => {
  const zipPath = path.join(process.cwd(), "dist", "sketsa-cpanel-ready.zip");
  if (fs.existsSync(zipPath)) {
    res.download(zipPath, "sketsa-cpanel-ready.zip");
  } else {
    res.status(404).send("File zip ekspor cPanel belum diterbitkan di server. Silakan jalankan 'npm run build' terlebih dahulu.");
  }
});

// ============================================
// API ROUTES
// ============================================

// 1. Authenticate / Login
app.post("/api/auth/login", (req, res) => {
  const { email } = req.body;
  if (!email) {
    res.status(400).json({ error: "Email wajib diisi" });
    return;
  }
  
  const trimmedEmail = email.trim().toLowerCase();
  const db = loadDb();
  let user = db.users.find((u) => u.email.toLowerCase() === trimmedEmail);
  
  if (!user) {
    // For simplicity of sandbox and ease of testing, auto-register client users on login
    // admins are pre-registered
    const isSpecialAdmin = trimmedEmail === "sketsa.chino@gmail.com";
    user = {
      id: "usr-" + Math.floor(1000 + Math.random() * 9000),
      email: trimmedEmail,
      role: isSpecialAdmin ? "admin" : "client",
      companyName: isSpecialAdmin ? "Sketsa Group Admin" : trimmedEmail.split("@")[0].toUpperCase(),
      createdAt: new Date().toISOString(),
    };
    db.users.push(user);
    saveDb(db);
  }
  
  res.json({ user });
});

// 2. Fetch Client's Active Projects / Invoices
app.get("/api/orders", (req, res) => {
  const userId = req.query.userId as string;
  const db = loadDb();
  
  if (!userId) {
    res.status(400).json({ error: "UserId required" });
    return;
  }

  const user = db.users.find(u => u.id === userId);
  if (!user) {
    res.status(404).json({ error: "User tidak ditemukan" });
    return;
  }

  if (user.role === "admin") {
    // Admin sees everything
    res.json({ orders: db.orders });
  } else {
    // Regular user sees only their orders
    const userOrders = db.orders.filter(o => o.userId === userId);
    res.json({ orders: userOrders });
  }
});

// 3. Create a New Order (Automated Invoice generation)
app.post("/api/orders", (req, res) => {
  const { userId, serviceType, packageName, price, businessName, addressOrDomain, description, paymentMethod } = req.body;
  
  if (!userId || !serviceType || !packageName || !price || !businessName) {
    res.status(400).json({ error: "Data pesanan tidak lengkap" });
    return;
  }

  const db = loadDb();
  const user = db.users.find(u => u.id === userId);
  if (!user) {
    res.status(404).json({ error: "User tidak ditemukan" });
    return;
  }

  // Generate 2-digit unique transfer code (e.g., 01 to 99)
  const uniqueDigit = Math.floor(1 + Math.random() * 98);
  const totalPrice = price + uniqueDigit;
  const invoiceId = `INV-${Math.floor(1000 + Math.random() * 9000)}`;

  const newOrder: Order = {
    id: invoiceId,
    userId,
    clientEmail: user.email,
    serviceType,
    packageName,
    price,
    uniqueDigit,
    totalPrice,
    status: "UNPAID",
    createdAt: new Date().toISOString(),
    paymentMethod: paymentMethod || "BCA_TRANSFER",
    businessName,
    addressOrDomain: addressOrDomain || "Belum ditentukan",
    description: description || `Pemesanan paket ${packageName} untuk ${businessName}.`,
    brief: {
      logoName: businessName,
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

  db.orders.unshift(newOrder);
  saveDb(db);

  res.status(201).json({ order: newOrder });
});

// 4. Update Project Brief (For client to specify details)
app.post("/api/orders/:id/brief", (req, res) => {
  const { id } = req.params;
  const { logoName, primaryColor, instagramHandle, referenceUrl, briefText, businessType } = req.body;
  
  const db = loadDb();
  const orderIndex = db.orders.findIndex(o => o.id === id);
  if (orderIndex === -1) {
    res.status(404).json({ error: "Pesanan tidak ditemukan" });
    return;
  }

  db.orders[orderIndex].brief = {
    logoName,
    primaryColor,
    instagramHandle,
    referenceUrl,
    briefText,
    businessType,
    updatedAt: new Date().toISOString()
  };

  saveDb(db);
  res.json({ success: true, order: db.orders[orderIndex] });
});

// 5. Automatic Payment Simulation Webhook
app.post("/api/payments/simulate", (req, res) => {
  const { invoiceId } = req.body;
  if (!invoiceId) {
    res.status(400).json({ error: "invoiceId required" });
    return;
  }

  const db = loadDb();
  const orderIndex = db.orders.findIndex(o => o.id === invoiceId);
  if (orderIndex === -1) {
    res.status(404).json({ error: "Invoice tidak ditemukan" });
    return;
  }

  const order = db.orders[orderIndex];
  if (order.status !== "UNPAID") {
    res.json({ message: "Invoice sudah lunas sebelumnya", order });
    return;
  }

  // Update order to PAID and advance milestones
  order.status = "PAID";
  // The first milestone is successfully done, second is now active
  order.milestones[0].status = "done";
  order.milestones[0].updatedAt = new Date().toISOString();
  order.milestones[1].status = "active";
  order.milestones[1].updatedAt = new Date().toISOString();

  db.orders[orderIndex] = order;
  saveDb(db);

  res.json({ success: true, message: "Pembayaran otomatis diterima & diverifikasi sistem callback!", order });
});

// 6. Admin milestone update handler
app.post("/api/admin/orders/:id/update-milestones", (req, res) => {
  const { id } = req.params;
  const { milestones, status } = req.body;

  const db = loadDb();
  const orderIndex = db.orders.findIndex(o => o.id === id);
  if (orderIndex === -1) {
    res.status(404).json({ error: "Pesanan tidak ditemukan" });
    return;
  }

  if (milestones) {
    db.orders[orderIndex].milestones = milestones;
  }
  if (status) {
    db.orders[orderIndex].status = status;
  }

  saveDb(db);
  res.json({ success: true, order: db.orders[orderIndex] });
});

// 7. Get General KPI Statistics for Dashboard
app.get("/api/admin/stats", (req, res) => {
  const db = loadDb();
  
  const totalClients = db.users.filter(u => u.role !== "admin").length;
  const totalOrders = db.orders.length;
  const paidOrders = db.orders.filter(o => o.status !== "UNPAID");
  const unpaidOrders = db.orders.filter(o => o.status === "UNPAID");
  
  const totalRevenue = paidOrders.reduce((sum, o) => sum + o.totalPrice, 0);
  const activeProjectsCount = db.orders.filter(o => o.status === "PAID" || o.status === "PROCESSING" || o.status === "DEVELOPMENT").length;

  res.json({
    totalClients,
    totalOrders,
    activeProjectsCount,
    totalRevenue,
    unpaidCount: unpaidOrders.length,
    paidCount: paidOrders.length
  });
});

// ============================================
// ENVIRONMENT & SERVING HANDLERS
// ============================================

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // Mount Vite dev server middleware in dev mode
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production mode
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

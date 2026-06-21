export interface ProjectMilestone {
  label: string;
  status: "pending" | "active" | "done";
  updatedAt: string;
}

export interface OrderBrief {
  logoName?: string;
  primaryColor?: string;
  instagramHandle?: string;
  referenceUrl?: string;
  briefText?: string;
  businessType?: string;
  updatedAt?: string;
}

export interface Order {
  id: string;
  userId: string;
  clientEmail: string;
  serviceType: "website" | "legalitas" | "sosmed" | "iso";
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

export interface User {
  id: string;
  email: string;
  role: "client" | "admin";
  companyName: string;
  name?: string;
  whatsappNumber?: string;
  shippingAddress?: string;
  hasPaidRegistration?: boolean;
  createdAt: string;
}

export interface DatabaseState {
  users: User[];
  orders: Order[];
}

export interface MockEmailLog {
  id: string;
  to: string;
  subject: string;
  body: string;
  sentAt: string;
}

export type ShipmentStatus =
  | "order_placed"
  | "production"
  | "ready_to_ship"
  | "shipped"
  | "in_transit"
  | "customs"
  | "warehouse"
  | "completed";

export type DocumentType =
  | "invoice"
  | "packing_list"
  | "bill_of_lading"
  | "st1"
  | "st3"
  | "phytosanitary"
  | "certificate_of_origin"
  | "contract"
  | "customs_declaration"
  | "other";

export type DocumentStatus = "pending" | "approved" | "rejected" | "expired";

export type NotificationType =
  | "status_change"
  | "document_uploaded"
  | "document_approved"
  | "document_rejected"
  | "deadline_approaching"
  | "customs_delay"
  | "payment_due"
  | "system";

export interface Employee {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar?: string;
  initials: string;
}

export interface Supplier {
  name: string;
  country: string;
  city: string;
  contactPerson: string;
  email: string;
}

export interface Route {
  origin: string;
  destination: string;
  via?: string[];
  transportMode: "sea" | "air" | "rail" | "truck" | "multimodal";
}

export interface Container {
  number: string;
  type: "20ft" | "40ft" | "40ft_hc" | "LCL";
  sealNumber: string;
}

export interface Cargo {
  description: string;
  hsCode: string;
  quantity: number;
  unit: string;
  weightKg: number;
  volumeCbm: number;
  valueUsd: number;
}

export interface StatusHistoryEntry {
  status: ShipmentStatus;
  date: string;
  updatedBy: string;
  note?: string;
}

export interface Shipment {
  id: string;
  referenceNumber: string;
  supplier: Supplier;
  route: Route;
  status: ShipmentStatus;
  container: Container;
  cargo: Cargo;
  etd: string; // Estimated Time of Departure
  eta: string; // Estimated Time of Arrival
  atd?: string; // Actual Time of Departure
  ata?: string; // Actual Time of Arrival
  createdAt: string;
  updatedAt: string;
  assignedTo: string; // employee id
  statusHistory: StatusHistoryEntry[];
  tags: string[];
  priority: "low" | "normal" | "high" | "urgent";
  incoterms: string;
  freightCost: number;
  customsCost?: number;
  totalCost?: number;
  notes?: string;
  documentCount: number;
}

export interface Document {
  id: string;
  shipmentId: string;
  shipmentRef: string;
  type: DocumentType;
  name: string;
  fileName: string;
  fileSize: number;
  status: DocumentStatus;
  uploadedBy: string; // employee id
  uploadedAt: string;
  approvedBy?: string;
  approvedAt?: string;
  expiryDate?: string;
  notes?: string;
  aiClassified: boolean;
  version: number;
}

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  shipmentId?: string;
  shipmentRef?: string;
  documentId?: string;
  read: boolean;
  createdAt: string;
  priority: "low" | "normal" | "high";
}

export interface HistoryEntry {
  id: string;
  shipmentId: string;
  shipmentRef: string;
  action: string;
  description: string;
  performedBy: string; // employee id
  performedAt: string;
  category: "status" | "document" | "data" | "system";
  oldValue?: string;
  newValue?: string;
}

export interface KPIData {
  totalShipments: number;
  activeShipments: number;
  completedThisMonth: number;
  pendingDocuments: number;
  totalValueUsd: number;
  avgTransitDays: number;
  onTimeDeliveryRate: number;
  customsClearanceRate: number;
}

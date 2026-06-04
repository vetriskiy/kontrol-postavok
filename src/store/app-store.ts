"use client";

import { create } from "zustand";
import type { Shipment, Document, Notification } from "@/types";
import { shipments as mockShipments, documents as mockDocuments, notifications as mockNotifications } from "@/lib/mock-data";

interface AppState {
  // Shipments
  shipments: Shipment[];
  selectedShipmentId: string | null;
  shipmentSearch: string;
  shipmentStatusFilter: string;
  shipmentPriorityFilter: string;

  // Documents
  documents: Document[];
  documentSearch: string;
  documentTypeFilter: string;
  documentStatusFilter: string;

  // Notifications
  notifications: Notification[];
  unreadCount: number;

  // UI
  sidebarOpen: boolean;
  currentUser: {
    id: string;
    name: string;
    email: string;
    role: string;
    initials: string;
  };

  // Actions
  setSelectedShipment: (id: string | null) => void;
  setShipmentSearch: (q: string) => void;
  setShipmentStatusFilter: (s: string) => void;
  setShipmentPriorityFilter: (p: string) => void;
  updateShipmentStatus: (id: string, status: Shipment["status"]) => void;

  setDocumentSearch: (q: string) => void;
  setDocumentTypeFilter: (t: string) => void;
  setDocumentStatusFilter: (s: string) => void;
  addDocument: (doc: Document) => void;
  updateDocumentStatus: (id: string, status: Document["status"]) => void;

  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;

  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  shipments: mockShipments,
  selectedShipmentId: null,
  shipmentSearch: "",
  shipmentStatusFilter: "all",
  shipmentPriorityFilter: "all",

  documents: mockDocuments,
  documentSearch: "",
  documentTypeFilter: "all",
  documentStatusFilter: "all",

  notifications: mockNotifications,
  unreadCount: mockNotifications.filter((n) => !n.read).length,

  sidebarOpen: true,
  currentUser: {
    id: "emp-001",
    name: "Alex Petrov",
    email: "a.petrov@logipro.com",
    role: "Senior Logistics Manager",
    initials: "AP",
  },

  setSelectedShipment: (id) => set({ selectedShipmentId: id }),
  setShipmentSearch: (q) => set({ shipmentSearch: q }),
  setShipmentStatusFilter: (s) => set({ shipmentStatusFilter: s }),
  setShipmentPriorityFilter: (p) => set({ shipmentPriorityFilter: p }),

  updateShipmentStatus: (id, status) => {
    set((state) => ({
      shipments: state.shipments.map((s) =>
        s.id === id
          ? {
              ...s,
              status,
              updatedAt: new Date().toISOString(),
              statusHistory: [
                ...s.statusHistory,
                {
                  status,
                  date: new Date().toISOString(),
                  updatedBy: get().currentUser.id,
                  note: `Status manually updated to ${status}`,
                },
              ],
            }
          : s
      ),
    }));
  },

  setDocumentSearch: (q) => set({ documentSearch: q }),
  setDocumentTypeFilter: (t) => set({ documentTypeFilter: t }),
  setDocumentStatusFilter: (s) => set({ documentStatusFilter: s }),

  addDocument: (doc) => {
    set((state) => ({
      documents: [doc, ...state.documents],
    }));
  },

  updateDocumentStatus: (id, status) => {
    set((state) => ({
      documents: state.documents.map((d) =>
        d.id === id
          ? {
              ...d,
              status,
              approvedBy: status === "approved" ? get().currentUser.id : undefined,
              approvedAt: status === "approved" ? new Date().toISOString() : undefined,
            }
          : d
      ),
    }));
  },

  markNotificationRead: (id) => {
    set((state) => {
      const updated = state.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      );
      return {
        notifications: updated,
        unreadCount: updated.filter((n) => !n.read).length,
      };
    });
  },

  markAllNotificationsRead: () => {
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, read: true })),
      unreadCount: 0,
    }));
  },

  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
}));

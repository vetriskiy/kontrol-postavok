import type { ShipmentStatus, DocumentType, DocumentStatus } from "@/types";

export const shipmentStatusConfig: Record<
  ShipmentStatus,
  { label: string; color: string; bgColor: string; dotColor: string; step: number }
> = {
  order_placed: {
    label: "Заказ размещён",
    color: "text-slate-700",
    bgColor: "bg-slate-100",
    dotColor: "bg-slate-500",
    step: 1,
  },
  production: {
    label: "Производство",
    color: "text-purple-700",
    bgColor: "bg-purple-100",
    dotColor: "bg-purple-500",
    step: 2,
  },
  ready_to_ship: {
    label: "Готов к отгрузке",
    color: "text-orange-700",
    bgColor: "bg-orange-100",
    dotColor: "bg-orange-500",
    step: 3,
  },
  shipped: {
    label: "Отгружен",
    color: "text-blue-700",
    bgColor: "bg-blue-100",
    dotColor: "bg-blue-500",
    step: 4,
  },
  in_transit: {
    label: "В пути",
    color: "text-cyan-700",
    bgColor: "bg-cyan-100",
    dotColor: "bg-cyan-500",
    step: 5,
  },
  customs: {
    label: "Таможня",
    color: "text-yellow-700",
    bgColor: "bg-yellow-100",
    dotColor: "bg-yellow-500",
    step: 6,
  },
  warehouse: {
    label: "Склад",
    color: "text-indigo-700",
    bgColor: "bg-indigo-100",
    dotColor: "bg-indigo-500",
    step: 7,
  },
  completed: {
    label: "Завершено",
    color: "text-success",
    bgColor: "bg-success/10",
    dotColor: "bg-success",
    step: 8,
  },
};

export const documentTypeConfig: Record<DocumentType, { label: string; shortLabel: string }> = {
  invoice: { label: "Счет-фактура", shortLabel: "Счет" },
  packing_list: { label: "Упаковочный лист", shortLabel: "Упаковка" },
  bill_of_lading: { label: "Коносамент", shortLabel: "КСМ" },
  st1: { label: "Форма СТ-1", shortLabel: "СТ-1" },
  st3: { label: "Форма СТ-3", shortLabel: "СТ-3" },
  phytosanitary: { label: "Фитосанитарный сертификат", shortLabel: "Фито" },
  certificate_of_origin: { label: "Сертификат происхождения", shortLabel: "СП" },
  contract: { label: "Контракт поставки", shortLabel: "Договор" },
  customs_declaration: { label: "Таможенная декларация", shortLabel: "ГТД" },
  other: { label: "Прочее", shortLabel: "Прочее" },
};

export const documentStatusConfig: Record<
  DocumentStatus,
  { label: string; variant: "success" | "warning" | "destructive" | "outline" }
> = {
  approved: { label: "Одобрено", variant: "success" },
  pending: { label: "На рассмотрении", variant: "warning" },
  rejected: { label: "Отклонено", variant: "destructive" },
  expired: { label: "Истекло", variant: "outline" },
};

export const priorityConfig = {
  low: { label: "Низкий", color: "text-muted-foreground" },
  normal: { label: "Нормальный", color: "text-blue-700" },
  high: { label: "Высокий", color: "text-orange-700" },
  urgent: { label: "Срочный", color: "text-error" },
};


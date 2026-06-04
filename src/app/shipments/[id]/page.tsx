import { AppLayout } from "@/components/layout/app-layout";
import { ShipmentCard } from "@/components/shipments/shipment-card";
import { shipments } from "@/lib/mock-data";
import { notFound } from "next/navigation";

interface ShipmentPageProps {
  params: Promise<{ id: string }>;
}

export default async function ShipmentDetailPage({ params }: ShipmentPageProps) {
  const { id } = await params;
  const shipment = shipments.find((s) => s.id === id);

  if (!shipment) {
    notFound();
  }

  return (
    <AppLayout>
      <ShipmentCard shipment={shipment} />
    </AppLayout>
  );
}

export function generateStaticParams() {
  return shipments.map((s) => ({ id: s.id }));
}

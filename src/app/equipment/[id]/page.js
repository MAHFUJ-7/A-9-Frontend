import EquipmentDetails from "@/components/equipment/EquipmentDetails";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Equipment details",
};

export default async function EquipmentDetailsPage({ params, searchParams }) {
  const { id } = await params;
  const query = await searchParams;
  return <EquipmentDetails id={id} paymentCancelled={query?.payment === "cancelled"} />;
}

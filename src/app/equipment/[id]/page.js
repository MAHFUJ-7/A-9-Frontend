import EquipmentDetails from "@/components/equipment/EquipmentDetails";
import { apiFetch } from "@/lib/api";
import { formatCurrency, rentalUnitLabel } from "@/lib/format";

export const dynamic = "force-dynamic";

function truncate(value, max = 155) {
  const text = String(value || "").replace(/\s+/g, " ").trim();
  if (text.length <= max) return text;
  return `${text.slice(0, max - 1).trimEnd()}…`;
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  try {
    const item = await apiFetch(`/api/equipment/${id}`);
    if (!item?.name) return { title: "Equipment details" };

    const price = `${formatCurrency(item.price)} / ${rentalUnitLabel(item.rentalType)}`;
    return {
      title: item.name,
      description: truncate(
        `${item.name} available for rent in ${item.location || "your area"} at ${price}. ${item.description || ""}`,
      ),
      alternates: { canonical: `/equipment/${id}` },
      robots: { index: false, follow: false },
      openGraph: {
        type: "article",
        title: item.name,
        description: truncate(item.description || `${item.name} — ${price}`),
        images: item.image ? [{ url: item.image }] : undefined,
      },
      twitter: {
        card: "summary_large_image",
        title: item.name,
        description: truncate(item.description || `${item.name} — ${price}`),
        images: item.image ? [item.image] : undefined,
      },
    };
  } catch {
    return { title: "Equipment details" };
  }
}

export default async function EquipmentDetailsPage({ params, searchParams }) {
  const { id } = await params;
  const query = await searchParams;
  return <EquipmentDetails id={id} paymentCancelled={query?.payment === "cancelled"} />;
}

import SandboxCheckout from "@/components/payment/SandboxCheckout";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Sandbox checkout",
  robots: { index: false, follow: false },
};

export default async function SandboxCheckoutPage({ searchParams }) {
  const query = await searchParams;
  const bookingId = Array.isArray(query.booking_id) ? query.booking_id[0] : query.booking_id;
  return <SandboxCheckout bookingId={bookingId || ""} />;
}

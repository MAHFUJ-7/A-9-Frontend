import PaymentSuccess from "@/components/payment/PaymentSuccess";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Payment successful",
  robots: { index: false, follow: false },
};

export default async function PaymentSuccessPage({ searchParams }) {
  const query = await searchParams;
  const sessionId = Array.isArray(query.session_id) ? query.session_id[0] : query.session_id;
  const bookingId = Array.isArray(query.booking_id) ? query.booking_id[0] : query.booking_id;
  const sandbox = (Array.isArray(query.sandbox) ? query.sandbox[0] : query.sandbox) === "1";
  return (
    <PaymentSuccess sessionId={sessionId || ""} bookingId={bookingId || ""} sandbox={sandbox} />
  );
}

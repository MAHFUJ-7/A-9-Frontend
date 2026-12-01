import PaymentCancelled from "@/components/payment/PaymentCancelled";

export const metadata = {
  title: "Payment cancelled",
  robots: { index: false, follow: false },
};

export default function PaymentCancelledPage() {
  return <PaymentCancelled />;
}

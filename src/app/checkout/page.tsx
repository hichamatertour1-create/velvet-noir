import type { Metadata } from "next";
import { CheckoutContent } from "./checkout-content";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Secure checkout at VELVET NOIR.",
};

export default function CheckoutPage() {
  return <CheckoutContent />;
}

import type { Metadata } from "next";
import { SaleContent } from "./sale-content";

export const metadata: Metadata = {
  title: "Sale",
  description: "Shop selected VELVET NOIR pieces at exclusive sale prices.",
};

export default function SalePage() {
  return <SaleContent />;
}

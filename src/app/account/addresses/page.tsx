import type { Metadata } from "next";
import { AddressesContent } from "./addresses-content";

export const metadata: Metadata = {
  title: "Addresses",
  description: "Manage your saved VELVET NOIR shipping addresses.",
};

export default function AddressesPage() {
  return <AddressesContent />;
}

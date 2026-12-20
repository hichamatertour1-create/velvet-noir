import type { Metadata } from "next";
import { WishlistContent } from "./wishlist-content";

export const metadata: Metadata = {
  title: "Wishlist",
  description: "Your saved VELVET NOIR pieces, kept in one place.",
};

export default function WishlistPage() {
  return <WishlistContent />;
}

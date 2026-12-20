import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "Learn how VELVET NOIR uses cookies and how you can manage them.",
};

export default function CookiesPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Cookie Policy"
      intro="Cookies are small text files stored on your device that help our store remember you and work smoothly. Here is how we use them and how you can stay in control."
      updated="December 2026"
      sections={[
        {
          heading: "What Are Cookies?",
          paragraphs: [
            "A cookie is a small file placed on your device when you visit a website. Cookies help websites remember your actions and preferences over time, such as your shopping bag contents, language, and display settings.",
          ],
        },
        {
          heading: "Types of Cookies We Use",
          items: [
            "Strictly necessary cookies: required for the store to function, including your shopping bag, wishlist, and secure checkout",
            "Preference cookies: remember choices such as language and display settings",
            "Analytics cookies: help us understand how visitors interact with our site so we can improve it",
            "Marketing cookies: used with your consent to show relevant content and measure our campaigns",
          ],
        },
        {
          heading: "Managing Cookies",
          paragraphs: [
            "Most web browsers allow you to control cookies through their settings. You can block or delete cookies at any time, but please note that disabling strictly necessary cookies may affect the functionality of your bag, wishlist, or checkout experience.",
          ],
        },
        {
          heading: "Third-Party Cookies",
          paragraphs: [
            "Some cookies are placed by trusted third parties, such as payment providers and analytics services, to help us operate our store securely and understand its performance. These third parties have their own privacy and cookie policies.",
          ],
        },
        {
          heading: "Updates to This Policy",
          paragraphs: [
            "We may update this Cookie Policy from time to time to reflect changes in technology or regulation. The latest version will always be available on this page.",
          ],
        },
      ]}
    />
  );
}

import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms and conditions that govern your use of the VELVET NOIR store.",
};

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms of Service"
      intro="These terms set out the agreement between you and VELVET NOIR when you browse our store or place an order. Please read them carefully."
      updated="December 2026"
      sections={[
        {
          heading: "Acceptance of Terms",
          paragraphs: [
            "By accessing or using velvetnoir.com, you agree to be bound by these Terms of Service and all applicable laws. If you do not agree with any part of these terms, please do not use our store.",
          ],
        },
        {
          heading: "Accounts",
          paragraphs: [
            "You are responsible for maintaining the confidentiality of your account credentials and for all activity that occurs under your account. Please notify us immediately if you suspect unauthorized use. We reserve the right to suspend accounts that violate these terms.",
          ],
        },
        {
          heading: "Orders & Pricing",
          paragraphs: [
            "All orders are subject to acceptance and availability. Prices are displayed in Saudi Riyal (SAR) and may change without notice. In the rare event of a pricing or stock error, we will contact you before processing your order and offer a full refund or an alternative.",
          ],
        },
        {
          heading: "Payment",
          paragraphs: [
            "We accept major credit and debit cards, Apple Pay, and bank transfer. Payment is captured at the time your order is confirmed. Your payment details are processed securely by our payment partners and are never stored on our servers.",
          ],
        },
        {
          heading: "Shipping & Delivery",
          paragraphs: [
            "Estimated delivery times begin from the moment your order is dispatched. Free standard shipping applies to orders over 500 SAR. Delivery timelines may be affected by customs, weather, or carrier delays beyond our control.",
          ],
        },
        {
          heading: "Returns & Exchanges",
          paragraphs: [
            "Unworn and unaltered items may be returned within 30 days of delivery. Items must be returned in their original packaging with all tags attached. Certain items, such as jewelry and intimate apparel, are final sale for hygiene reasons.",
          ],
        },
        {
          heading: "Intellectual Property",
          paragraphs: [
            "All content on this website, including text, images, designs, logos, and product photography, is the property of VELVET NOIR and is protected by applicable copyright and trademark laws. You may not reproduce or redistribute our content without prior written permission.",
          ],
        },
        {
          heading: "Limitation of Liability",
          paragraphs: [
            "VELVET NOIR is not liable for indirect, incidental, or consequential damages arising from your use of the store or any products purchased through it, to the fullest extent permitted by law.",
          ],
        },
        {
          heading: "Governing Law",
          paragraphs: [
            "These terms are governed by the laws of the Kingdom of Saudi Arabia. Any disputes will be subject to the exclusive jurisdiction of the competent courts in Riyadh.",
          ],
        },
        {
          heading: "Changes to These Terms",
          paragraphs: [
            "We may update these terms from time to time. The latest version will always be posted on this page with the date of revision. Continued use of the store after changes take effect constitutes acceptance of the updated terms.",
          ],
        },
      ]}
    />
  );
}

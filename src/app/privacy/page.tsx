import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How VELVET NOIR collects, uses, and protects your personal information.",
};

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      intro="Your trust is at the heart of everything we create. This policy explains what information we collect, why we collect it, and how you stay in control."
      updated="December 2026"
      sections={[
        {
          heading: "Information We Collect",
          paragraphs: [
            "We collect information you share directly with us when you create an account, place an order, subscribe to our newsletter, or contact customer care.",
          ],
          items: [
            "Contact details such as name, email address, phone number, and shipping address",
            "Order information including products purchased, sizes, and payment confirmation",
            "Account preferences such as wishlist items and saved addresses",
            "Technical data like browser type, device, and pages visited",
          ],
        },
        {
          heading: "How We Use Your Information",
          paragraphs: ["Your information helps us deliver a personal and secure shopping experience."],
          items: [
            "Processing and delivering your orders",
            "Providing customer service and responding to inquiries",
            "Sending order updates and, with your consent, style news and offers",
            "Improving our website, products, and services",
            "Preventing fraud and keeping our store secure",
          ],
        },
        {
          heading: "Sharing & Disclosure",
          paragraphs: [
            "We never sell your personal information. We share it only with trusted partners who help us operate our store, such as payment processors, shipping carriers, and technology providers. These partners are required to protect your data and use it only for the services they provide to us. We may also disclose information where required by law.",
          ],
        },
        {
          heading: "Cookies & Tracking",
          paragraphs: [
            "We use cookies and similar technologies to keep your bag and wishlist working, remember your preferences, and understand how the site is used. You can manage your cookie choices at any time through your browser settings. See our Cookie Policy for more details.",
          ],
        },
        {
          heading: "Data Retention & Security",
          paragraphs: [
            "We keep your information only for as long as needed to provide our services and meet legal obligations. We use administrative, technical, and physical safeguards, including encryption, to protect your data against unauthorized access.",
          ],
        },
        {
          heading: "Your Rights",
          paragraphs: ["Depending on where you live, you may have the right to:"],
          items: [
            "Access the personal information we hold about you",
            "Request correction of inaccurate or incomplete information",
            "Request deletion of your personal information",
            "Object to or restrict certain processing",
            "Withdraw consent for marketing communications at any time",
          ],
        },
        {
          heading: "Contact Us",
          paragraphs: [
            "If you have questions about this Privacy Policy or your personal information, please contact our privacy team at privacy@velvetnoir.com or through our Contact page.",
          ],
        },
      ]}
    />
  );
}

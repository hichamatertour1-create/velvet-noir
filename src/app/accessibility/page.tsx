import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Accessibility",
  description: "VELVET NOIR's commitment to making our store accessible to everyone.",
};

export default function AccessibilityPage() {
  return (
    <LegalPage
      eyebrow="Inclusion"
      title="Accessibility"
      intro="Fashion should be for everyone. We are committed to making the VELVET NOIR experience usable, inclusive, and enjoyable for all of our customers."
      updated="December 2026"
      sections={[
        {
          heading: "Our Commitment",
          paragraphs: [
            "We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 Level AA. Accessibility is an ongoing effort, and we continually review and improve our digital experience so every customer can shop with confidence.",
          ],
        },
        {
          heading: "What We Are Doing",
          items: [
            "Building our store with semantic HTML and clear heading structures",
            "Supporting keyboard navigation for all interactive elements",
            "Providing descriptive alternative text for product imagery",
            "Maintaining strong color contrast between text and backgrounds",
            "Testing our experience with assistive technologies and real customers",
          ],
        },
        {
          heading: "Assistive Technology Support",
          paragraphs: [
            "Our website is designed to work with current versions of major screen readers, including NVDA, JAWS, and VoiceOver, as well as browser zoom and text-resizing tools.",
          ],
        },
        {
          heading: "Ongoing Improvements",
          paragraphs: [
            "We regularly audit our store and train our team on inclusive design practices. As we introduce new features, we evaluate them against accessibility best practices before launch.",
          ],
        },
        {
          heading: "Feedback & Assistance",
          paragraphs: [
            "If you encounter any barrier while shopping with us, or need assistance completing an order, please contact our customer care team at accessibility@velvetnoir.com. We welcome your feedback and will work to resolve issues promptly.",
          ],
        },
      ]}
    />
  );
}

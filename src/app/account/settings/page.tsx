import type { Metadata } from "next";
import { SettingsForm } from "./settings-form";

export const metadata: Metadata = {
  title: "Settings",
  description: "Update your VELVET NOIR profile, password, and communication preferences.",
};

export default function SettingsPage() {
  return <SettingsForm />;
}

"use client";

import {
  Toast,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from "@/components/ui/toast";
import { X } from "lucide-react";

export function Toaster() {
  return (
    <ToastProvider>
      <ToastViewport className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 w-[320px] max-w-[calc(100vw-2rem)]" />
      <ToastProvider>
        <style jsx>{`
          .toast-custom {
            background: var(--color-surface-elevated);
            border: 1px solid var(--color-border);
            border-radius: 8px;
            padding: 16px;
            box-shadow: 0 20px 40px -20px rgba(0, 0, 0, 0.5);
            backdrop-filter: blur(20px);
            animation: slideIn 0.4s var(--ease-out);
          }
          @keyframes slideIn {
            from { opacity: 0; transform: translateX(100%); }
            to { opacity: 1; transform: translateX(0); }
          }
        `}</style>
      </ToastProvider>
    </ToastProvider>
  );
}
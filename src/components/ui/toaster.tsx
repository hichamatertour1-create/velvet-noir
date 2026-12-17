"use client";

import { ToastProvider, ToastViewport } from "@/components/ui/toast";

export function Toaster() {
  return (
    <ToastProvider>
      <ToastViewport className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 w-[320px] max-w-[calc(100vw-2rem)]" />
    </ToastProvider>
  );
}

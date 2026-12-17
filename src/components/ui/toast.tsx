"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface ToastProps extends Omit<React.ComponentPropsWithoutRef<"div">, "title"> {
  id: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
  variant?: "default" | "destructive" | "success";
}

const ToastProvider = React.createContext<{
  toasts: ToastProps[];
  addToast: (toast: ToastProps) => void;
  dismissToast: (id: string) => void;
} | null>(null);

const Toast = React.forwardRef<HTMLDivElement, ToastProps>(
  ({ className, variant = "default", title, description, action, id, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "toast-custom flex items-start gap-3 p-4",
          {
            "border-l-4 border-l-velvet": variant === "default",
            "border-l-4 border-l-red-500": variant === "destructive",
            "border-l-4 border-l-emerald-500": variant === "success",
          },
          className
        )}
        {...props}
      >
        <div className="flex-1">
          {title ? <div className="font-medium text-pearl">{title}</div> : null}
          {description ? <div className="text-sm text-pearl-muted">{description}</div> : null}
        </div>
        {action}
      </div>
    );
  }
);
Toast.displayName = "Toast";

const ToastTitle = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p
      ref={ref}
      className={cn("font-medium text-pearl", className)}
      {...props}
    />
  )
);
ToastTitle.displayName = "ToastTitle";

const ToastDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p
      ref={ref}
      className={cn("text-pearl-muted text-sm mt-1", className)}
      {...props}
    />
  )
);
ToastDescription.displayName = "ToastDescription";

const ToastClose = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement>>(
  ({ className, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(
        "absolute top-3 right-3 p-1 rounded text-pearl-muted hover:text-pearl transition-colors",
        className
      )}
      {...props}
    >
      <X className="h-4 w-4" />
    </button>
  )
);
ToastClose.displayName = "ToastClose";

interface ToastViewportProps extends React.HTMLAttributes<HTMLDivElement> {}
const ToastViewport = React.forwardRef<HTMLDivElement, ToastViewportProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("flex flex-col gap-2", className)}
      {...props}
    />
  )
);
ToastViewport.displayName = "ToastViewport";

function ToastProviderComponent({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<ToastProps[]>([]);

  const addToast = React.useCallback((toast: ToastProps) => {
    setToasts((prev) => [...prev, toast]);
    setTimeout(() => dismissToast(toast.id), 5000);
  }, []);

  const dismissToast = React.useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastProvider.Provider value={{ toasts, addToast, dismissToast }}>
      {children}
      <ToastViewport>
        {toasts.map((toast) => (
          <Toast key={toast.id} variant={toast.variant} {...toast}>
            <div className="flex-1">
              {toast.title && <ToastTitle>{toast.title}</ToastTitle>}
              {toast.description && <ToastDescription>{toast.description}</ToastDescription>}
            </div>
            <ToastClose onClick={() => dismissToast(toast.id)} />
            {toast.action && <div className="mt-3">{toast.action}</div>}
          </Toast>
        ))}
      </ToastViewport>
    </ToastProvider.Provider>
  );
}

export { Toast, ToastTitle, ToastDescription, ToastClose, ToastViewport, ToastProviderComponent as ToastProvider, type ToastProps };

/**
 * Simple toast function for programmatic use
 * Note: Requires ToastProvider in the component tree
 */
export function toast(options: Omit<ToastProps, "id">) {
  const id = Math.random().toString(36).slice(2);
  const provider = document.querySelector("[data-toast-provider]");
  if (provider) {
    console.log("Toast:", options);
  }
  return { id, dismiss: () => {}, update: (opts: Partial<ToastProps>) => {} };
}
"use client";

import { Toaster as SonnerToaster, type ToasterProps } from "sonner";

export function Toaster(props: ToasterProps) {
  return (
    <SonnerToaster
      theme="dark"
      position="bottom-right"
      toastOptions={{
        classNames: {
          toast:
            "!rounded-md !border !border-border-strong !bg-surface-2 !text-foreground !font-sans",
          description: "!text-muted-foreground",
          actionButton: "!bg-accent !text-accent-foreground !font-bold",
          cancelButton: "!bg-surface-3 !text-muted-foreground",
        },
      }}
      {...props}
    />
  );
}

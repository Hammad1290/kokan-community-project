"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { Toaster } from "react-hot-toast";

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 30000,
            retry: false,
            refetchOnWindowFocus: false,
          },
        },
      }),
  );

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 3800,
          style: {
            borderRadius: "12px",
            fontSize: "14px",
            fontWeight: 600,
            color: "#000000",
            border: "1px solid #E5E7EB",
            boxShadow: "0 10px 25px rgba(0, 0, 0, 0.12)",
          },
          success: {
            iconTheme: { primary: "#2563EB", secondary: "#FFFFFF" },
          },
          error: {
            iconTheme: { primary: "#DC2626", secondary: "#FFFFFF" },
          },
        }}
      />
    </QueryClientProvider>
  );
}

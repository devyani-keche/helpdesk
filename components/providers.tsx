"use client";

import { QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { Provider } from "react-redux";
import { SessionSync } from "@/components/shell/SessionSync";
import { Toast } from "@/components/ui/Toast";
import { createQueryClient } from "@/lib/query/client";
import { store } from "@/lib/store/store";

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => createQueryClient());

  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <SessionSync />
        {children}
        <Toast />
      </QueryClientProvider>
    </Provider>
  );
}

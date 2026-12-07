"use client";

import { clearToast } from "@/features/session/sessionSlice";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { useEffect } from "react";

export function Toast() {
  const toast = useAppSelector((state) => state.session.toast);
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => dispatch(clearToast()), 3200);
    return () => window.clearTimeout(timer);
  }, [toast, dispatch]);

  if (!toast) return null;

  return (
    <div
      role="status"
      className="fixed bottom-4 right-4 z-50 max-w-sm rounded-lg border border-slate-200 bg-slate-900 px-4 py-3 text-sm text-white shadow-lg"
    >
      {toast}
    </div>
  );
}

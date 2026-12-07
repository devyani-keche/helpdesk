"use client";

import {
  hydrateSession,
  SESSION_STORAGE_KEY,
} from "@/features/session/sessionSlice";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { useEffect } from "react";

export function SessionSync() {
  const dispatch = useAppDispatch();
  const role = useAppSelector((state) => state.session.role);
  const displayName = useAppSelector((state) => state.session.displayName);

  useEffect(() => {
    const raw = window.localStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw) as {
        role?: "requester" | "agent" | null;
        displayName?: string;
      };
      if (parsed.role === "requester" || parsed.role === "agent") {
        dispatch(
          hydrateSession({
            role: parsed.role,
            displayName: parsed.displayName ?? "",
          }),
        );
      }
    } catch {
      window.localStorage.removeItem(SESSION_STORAGE_KEY);
    }
  }, [dispatch]);

  useEffect(() => {
    window.localStorage.setItem(
      SESSION_STORAGE_KEY,
      JSON.stringify({ role, displayName }),
    );
  }, [role, displayName]);

  return null;
}

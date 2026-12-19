"use client";

import { useEffect, useRef, useState } from "react";
import ThemeToggle from "@/components/ThemeToggle";

export function showToast(msg: string) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("bw:toast", { detail: msg }));
  }
}

export default function ScrollHelpers() {
  const [toastMsg, setToastMsg] = useState("");
  const [visible, setVisible] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    function onToast(e: Event) {
      const detail = (e as CustomEvent<string>).detail;
      if (!detail) return;
      setToastMsg(detail);
      setVisible(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setVisible(false), 2200);
    }

    window.addEventListener("bw:toast", onToast);
    return () => {
      window.removeEventListener("bw:toast", onToast);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <>
      <ThemeToggle />
      <div
        id="toast"
        className={`toast ${visible ? "show" : ""}`}
        role="status"
        aria-live="polite"
      >
        {toastMsg}
      </div>
    </>
  );
}

"use client";

import { RefObject, useEffect, useRef } from "react";

interface ScrollCraftApi {
  layout: () => void;
  read: () => void;
  destroy: () => void;
}

declare global {
  interface Window {
    ScrollCraft?: {
      mount: (
        root?: HTMLElement | Document | string | null,
        opts?: { lerp?: number },
      ) => ScrollCraftApi;
      reduce: boolean;
      instances: ScrollCraftApi[];
    };
  }
}

let engineLoadPromise: Promise<void> | null = null;

function ensureScrollCraftLoaded(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (window.ScrollCraft) return Promise.resolve();
  if (engineLoadPromise) return engineLoadPromise;

  engineLoadPromise = new Promise<void>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[data-scrollcraft-engine="true"]',
    );
    if (existing) {
      if (window.ScrollCraft) {
        resolve();
      } else {
        existing.addEventListener("load", () => resolve(), { once: true });
        existing.addEventListener("error", () => reject(new Error("ScrollCraft failed to load")), {
          once: true,
        });
      }
      return;
    }

    const script = document.createElement("script");
    script.src = "/vendor/scrollcraft.js";
    script.async = true;
    script.dataset.scrollcraftEngine = "true";
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("ScrollCraft failed to load"));
    document.head.appendChild(script);
  });

  return engineLoadPromise;
}

export function useScrollCraft(
  rootRef: RefObject<HTMLElement | null>,
  deps: unknown[] = [],
) {
  const apiRef = useRef<ScrollCraftApi | null>(null);

  useEffect(() => {
    let active = true;
    let instance: ScrollCraftApi | null = null;

    const init = async () => {
      if (typeof window === "undefined") return;
      try {
        await ensureScrollCraftLoaded();
      } catch {
        return;
      }
      if (!active || !window.ScrollCraft || !rootRef.current) return;

      instance = window.ScrollCraft.mount(rootRef.current);
      apiRef.current = instance;
    };

    init();

    return () => {
      active = false;
      if (instance) {
        instance.destroy();
        instance = null;
      }
      apiRef.current = null;
      if (typeof document !== "undefined") {
        document.documentElement.style.removeProperty("--sc-canvas");
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return apiRef;
}

"use client";

import { useEffect } from "react";
import { repairGalleryItems } from "@/lib/mock-data";
import { useCMSStore } from "@/store/cms-store";

/** Rehydrates persisted CMS data and repairs gallery images on the client */
export function CMSHydration({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const unsub = useCMSStore.persist.onFinishHydration((state) => {
      if (!state) return;
      const fixed = repairGalleryItems(state.gallery);
      useCMSStore.setState({ gallery: fixed });
    });

    void useCMSStore.persist.rehydrate();

    return unsub;
  }, []);

  return <>{children}</>;
}

"use client";

import { useEffect } from "react";

/** Disables the browser right-click menu across every page. */
export default function DisableContextMenu() {
  useEffect(() => {
    const blockContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };
    const blockRightButton = (e: MouseEvent) => {
      if (e.button === 2) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    document.addEventListener("contextmenu", blockContextMenu, true);
    document.addEventListener("mousedown", blockRightButton, true);
    document.addEventListener("auxclick", blockRightButton, true);

    return () => {
      document.removeEventListener("contextmenu", blockContextMenu, true);
      document.removeEventListener("mousedown", blockRightButton, true);
      document.removeEventListener("auxclick", blockRightButton, true);
    };
  }, []);

  return null;
}

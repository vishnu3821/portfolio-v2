"use client";

import { useEffect } from "react";

export function ErrorSuppressor() {
  useEffect(() => {
    const originalError = console.error;
    console.error = (...args) => {
      if (
        typeof args[0] === "string" &&
        (args[0].includes("computeBoundingSphere") ||
          args[0].includes("NaN"))
      ) {
        return; // Suppress specific Three.js warning that triggers Next.js overlay
      }
      originalError(...args);
    };

    return () => {
      console.error = originalError;
    };
  }, []);

  return null;
}

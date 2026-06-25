"use client";

import { useEffect } from "react";

export function useScrollReveal() {
  useEffect(() => {
    // Helper function to handle intersection
    const observerCallback = (entries: IntersectionObserverEntry[], observer: IntersectionObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          // Optional: stop observing once animate-in is done
          observer.unobserve(entry.target);
        }
      });
    };

    const observerOptions = {
      root: null, // viewport
      rootMargin: "0px 0px -10% 0px", // triggers slightly before elements are fully visible
      threshold: 0.1, // trigger when 10% of element is visible
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    // Get all reveal elements
    const revealElements = document.querySelectorAll(".reveal-element");
    revealElements.forEach((el) => observer.observe(el));

    // Cleanup
    return () => {
      revealElements.forEach((el) => observer.unobserve(el));
      observer.disconnect();
    };
  }, []);
}

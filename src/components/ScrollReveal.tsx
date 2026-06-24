"use client";

import { useEffect } from "react";

const revealSelectors = [
  "main > header",
  "main > section",
  "main h1",
  "main h2",
  "main h3",
  "main p",
  "main li",
  "main button",
  "main img",
  "main .grid > div",
  "footer > div",
].join(",");

export default function ScrollReveal() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>(revealSelectors)).filter(
      (element) => !element.closest("[data-no-reveal]"),
    );

    elements.forEach((element, index) => {
      element.classList.add("reveal-on-scroll");
      element.style.setProperty("--reveal-delay", `${Math.min(index % 8, 6) * 55}ms`);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: "0px 0px -12% 0px",
        threshold: 0.12,
      },
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return null;
}

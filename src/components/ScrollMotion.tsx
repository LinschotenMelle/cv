"use client";

import { useEffect } from "react";

type RevealVariant = "" | "reveal-mask" | "reveal-pop";

const REVEAL_GROUPS: ReadonlyArray<{ selector: string; variant: RevealVariant }> = [
  { selector: ".layer h2, .shell h2", variant: "reveal-mask" },
  { selector: ".proud li, .built li, .ai-list li", variant: "reveal-pop" },
  {
    selector:
      ".chapter-label, .chapter .sub, .hycare-highlights > div, .figures > div, .proud h3, .built h3, .ai-grid > div, .cols h3, .rows li, .tags li, .shell-grid p, .term, .contact .wrap > p, .contact .actions",
    variant: "",
  },
];
const STAGGERED_GROUP_SELECTOR = ".bars, .days";
const COUNTER_SELECTOR = ".big-number, .streak-count, .figures dt";
const SCROLL_TRACKED_SELECTOR = ".intro, .layer, .ticker";

const COUNTER_PATTERN = /^(\D*)([\d.]+)(.*)$/;
const COUNTER_DURATION_IN_MILLISECONDS = 1300;
const MASK_SETTLE_DELAY_IN_MILLISECONDS = 1100;
const REVEAL_STAGGER_IN_MILLISECONDS = 80;
const REVEAL_MAX_STAGGER_STEPS = 6;
const OFFSCREEN_TRACKING_MARGIN_IN_PIXELS = 300;

function selectAll(selector: string): HTMLElement[] {
  return Array.from(document.querySelectorAll<HTMLElement>(selector));
}

function formatWithThousandsDots(value: number): string {
  return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function animateCounter(element: HTMLElement) {
  const fullText = element.dataset.full;
  const match = fullText?.match(COUNTER_PATTERN);
  if (!fullText || !match) {
    return;
  }
  const [, prefix, digits, suffix] = match;
  const target = parseInt(digits.replace(/\./g, ""), 10);
  let startTime: number | null = null;

  function step(time: number) {
    startTime ??= time;
    const progress = Math.min(1, (time - startTime) / COUNTER_DURATION_IN_MILLISECONDS);
    if (progress >= 1) {
      element.textContent = fullText!;
      return;
    }
    const eased = 1 - Math.pow(1 - progress, 3);
    element.textContent = prefix + formatWithThousandsDots(Math.round(target * eased)) + suffix;
    requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

/**
 * Scroll-linked motion: progress bar, hero drift, floating shapes, heading drift and the ticker,
 * plus reveals and counters. Content stays visible until the first scroll; only what is still
 * below the screen at that moment gets animated in.
 */
export function ScrollMotion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    if (!("IntersectionObserver" in window)) {
      return;
    }

    const progressBar = document.querySelector<HTMLElement>(".scroll-progress");
    const intro = document.querySelector<HTMLElement>(".intro");
    const trackedElements = selectAll(SCROLL_TRACKED_SELECTOR);
    const pendingTimeouts: number[] = [];
    let frameRequested = false;

    function updateScrollValues() {
      frameRequested = false;
      const scrollY = window.scrollY || 0;
      const viewportHeight = window.innerHeight;
      const maxScroll = document.documentElement.scrollHeight - viewportHeight;
      const progress = maxScroll > 0 ? Math.min(1, scrollY / maxScroll) : 0;
      progressBar?.style.setProperty("transform", `scaleX(${progress})`);
      intro?.style.setProperty("--scroll-y", scrollY.toFixed(1));
      for (const element of trackedElements) {
        const bounds = element.getBoundingClientRect();
        const offscreen =
          bounds.bottom < -OFFSCREEN_TRACKING_MARGIN_IN_PIXELS ||
          bounds.top > viewportHeight + OFFSCREEN_TRACKING_MARGIN_IN_PIXELS;
        if (offscreen) {
          continue;
        }
        element.style.setProperty("--offset-top", bounds.top.toFixed(1));
        element.style.setProperty("--offset-top-px", `${bounds.top.toFixed(1)}px`);
      }
    }

    function requestScrollUpdate() {
      if (frameRequested) {
        return;
      }
      frameRequested = true;
      requestAnimationFrame(updateScrollValues);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            continue;
          }
          const element = entry.target as HTMLElement;
          observer.unobserve(element);
          if (element.dataset.full) {
            animateCounter(element);
            continue;
          }
          if (element.classList.contains("stagger-armed")) {
            element.classList.add("stagger-in");
            continue;
          }
          element.classList.add("reveal-in");
          if (element.classList.contains("reveal-mask")) {
            pendingTimeouts.push(
              window.setTimeout(
                () => element.classList.add("reveal-done"),
                MASK_SETTLE_DELAY_IN_MILLISECONDS,
              ),
            );
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );

    function armAnimations() {
      const viewportHeight = window.innerHeight;
      const isBelowScreen = (element: HTMLElement) =>
        element.getBoundingClientRect().top > viewportHeight;

      for (const group of REVEAL_GROUPS) {
        const indexPerParent = new Map<ParentNode | null, number>();
        for (const element of selectAll(group.selector)) {
          const index = indexPerParent.get(element.parentNode) ?? 0;
          indexPerParent.set(element.parentNode, index + 1);
          if (!isBelowScreen(element)) {
            continue;
          }
          const delay = Math.min(index, REVEAL_MAX_STAGGER_STEPS) * REVEAL_STAGGER_IN_MILLISECONDS;
          element.style.setProperty("--reveal-delay", `${delay}ms`);
          element.classList.add("reveal-armed");
          if (group.variant) {
            element.classList.add(group.variant);
          }
          observer.observe(element);
        }
      }

      for (const group of selectAll(STAGGERED_GROUP_SELECTOR)) {
        if (!isBelowScreen(group)) {
          continue;
        }
        Array.from(group.children).forEach((child, index) => {
          const target = child.querySelector<HTMLElement>(".fill") ?? (child as HTMLElement);
          target.style.setProperty("--stagger-index", String(index));
        });
        group.classList.add("stagger-armed");
        observer.observe(group);
      }

      for (const counter of selectAll(COUNTER_SELECTOR)) {
        const fullText = counter.textContent ?? "";
        const match = fullText.match(COUNTER_PATTERN);
        if (!match || !isBelowScreen(counter)) {
          continue;
        }
        counter.dataset.full = fullText;
        counter.textContent = `${match[1]}0${match[3]}`;
        observer.observe(counter);
      }
    }

    window.addEventListener("scroll", requestScrollUpdate, { passive: true });
    window.addEventListener("resize", requestScrollUpdate);
    window.addEventListener("scroll", armAnimations, { passive: true, once: true });
    updateScrollValues();

    return () => {
      window.removeEventListener("scroll", requestScrollUpdate);
      window.removeEventListener("resize", requestScrollUpdate);
      window.removeEventListener("scroll", armAnimations);
      observer.disconnect();
      pendingTimeouts.forEach((timeout) => window.clearTimeout(timeout));
    };
  }, []);

  return null;
}

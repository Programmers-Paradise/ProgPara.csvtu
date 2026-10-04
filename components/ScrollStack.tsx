"use client";

import React, { useLayoutEffect, useEffect, useRef, useCallback, ReactNode } from "react";
import "./ScrollStack.css";

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export interface ScrollStackItemProps {
  children: ReactNode;
  itemClassName?: string;
}

export const ScrollStackItem: React.FC<ScrollStackItemProps> = ({
  children,
  itemClassName = "",
}) => (
  <div className={`scroll-stack-card ${itemClassName}`.trim()}>{children}</div>
);

export interface ScrollStackProps {
  children: ReactNode;
  className?: string;
  itemDistance?: number;
  itemScale?: number;
  itemStackDistance?: number;
  stackPosition?: string;
  scaleEndPosition?: string;
  baseScale?: number;
  scaleDuration?: number;
  rotationAmount?: number;
  blurAmount?: number;
  useWindowScroll?: boolean;
  onStackComplete?: () => void;
}

interface TransformState {
  translateY: number;
  scale: number;
  rotation: number;
  blur: number;
}

const ScrollStack: React.FC<ScrollStackProps> = ({
  children,
  className = "",
  itemDistance = 80,
  itemScale = 0.03,
  itemStackDistance = 30,
  stackPosition = "18%",
  scaleEndPosition = "10%",
  baseScale = 0.86,
  scaleDuration = 0.5,
  rotationAmount = 0,
  blurAmount = 0,
  useWindowScroll = false,
  onStackComplete,
}) => {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const stackCompletedRef = useRef<boolean>(false);
  const animationFrameRef = useRef<number | null>(null);
  const cardsRef = useRef<HTMLElement[]>([]);
  const cardOffsetsRef = useRef<number[]>([]);
  const endElementTopRef = useRef<number>(0);
  const lastTransformsRef = useRef<Map<number, TransformState>>(new Map());
  const isUpdatingRef = useRef<boolean>(false);

  const calculateProgress = useCallback((scrollTop: number, start: number, end: number) => {
    if (scrollTop <= start) return 0;
    if (scrollTop >= end) return 1;
    return (scrollTop - start) / (end - start);
  }, []);

  const parsePercentage = useCallback((value: string | number, containerHeight: number) => {
    if (typeof value === "string" && value.includes("%")) {
      return (parseFloat(value) / 100) * containerHeight;
    }
    return typeof value === "number" ? value : parseFloat(value);
  }, []);

  const getScrollData = useCallback(() => {
    if (useWindowScroll) {
      return {
        scrollTop: window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0,
        containerHeight: window.innerHeight || document.documentElement.clientHeight,
        scrollContainer: document.documentElement,
      };
    } else {
      const scroller = scrollerRef.current;
      return {
        scrollTop: scroller ? scroller.scrollTop : 0,
        containerHeight: scroller ? scroller.clientHeight : 0,
        scrollContainer: scroller,
      };
    }
  }, [useWindowScroll]);

  // Accurately measure baseline untransformed card top offsets
  const cacheElementOffsets = useCallback(() => {
    const offsets: number[] = [];
    cardsRef.current.forEach((card, i) => {
      if (!card) return;

      // Temporarily remove transform to measure pure layout offsetTop
      const prevTransform = card.style.transform;
      card.style.transform = "none";

      let top = 0;
      let el: HTMLElement | null = card;
      while (el) {
        top += el.offsetTop;
        el = el.offsetParent as HTMLElement | null;
      }
      offsets.push(top);

      card.style.transform = prevTransform;
      card.style.zIndex = `${(i + 1) * 10}`;
      card.style.position = "relative";
    });
    cardOffsetsRef.current = offsets;

    const endElement = useWindowScroll
      ? (document.querySelector(".scroll-stack-end") as HTMLElement | null)
      : (scrollerRef.current?.querySelector(".scroll-stack-end") as HTMLElement | null);

    if (endElement) {
      const prevTransform = endElement.style.transform;
      endElement.style.transform = "none";
      let top = 0;
      let el: HTMLElement | null = endElement;
      while (el) {
        top += el.offsetTop;
        el = el.offsetParent as HTMLElement | null;
      }
      endElementTopRef.current = top;
      endElement.style.transform = prevTransform;
    }
  }, [useWindowScroll]);

  const updateCardTransforms = useCallback(() => {
    if (!cardsRef.current.length || isUpdatingRef.current) return;

    isUpdatingRef.current = true;

    const { scrollTop, containerHeight } = getScrollData();
    const stackPositionPx = parsePercentage(stackPosition, containerHeight);

    const endElementTop = endElementTopRef.current;
    const offsets = cardOffsetsRef.current;
    const totalCards = cardsRef.current.length;

    cardsRef.current.forEach((card, i) => {
      if (!card) return;

      const cardTop = offsets[i] || 0;
      const nextCardTop = offsets[i + 1] || cardTop + containerHeight * 0.6;

      const pinStart = cardTop - stackPositionPx - itemStackDistance * i;
      const pinEnd = Math.max(pinStart + 100, endElementTop - containerHeight + itemStackDistance * i);

      // Card scale shrinks as the next card scrolls up to cover it
      const nextPinStart = nextCardTop - stackPositionPx - itemStackDistance * (i + 1);
      const scaleProgress = calculateProgress(scrollTop, pinStart, nextPinStart);

      const targetScale = baseScale + i * itemScale;
      const scale = scrollTop < pinStart ? 1 : 1 - scaleProgress * (1 - targetScale);
      const rotation = rotationAmount ? i * rotationAmount * scaleProgress : 0;

      let blur = 0;
      if (blurAmount && i < totalCards - 1) {
        blur = scaleProgress * blurAmount;
      }

      let translateY = 0;
      if (scrollTop >= pinStart && scrollTop <= pinEnd) {
        translateY = scrollTop - cardTop + stackPositionPx + itemStackDistance * i;
      } else if (scrollTop > pinEnd) {
        translateY = pinEnd - cardTop + stackPositionPx + itemStackDistance * i;
      }

      const newTransform: TransformState = {
        translateY,
        scale,
        rotation,
        blur,
      };

      const lastTransform = lastTransformsRef.current.get(i);
      const hasChanged =
        !lastTransform ||
        Math.abs(lastTransform.translateY - newTransform.translateY) > 0.05 ||
        Math.abs(lastTransform.scale - newTransform.scale) > 0.0005 ||
        Math.abs(lastTransform.rotation - newTransform.rotation) > 0.05 ||
        Math.abs(lastTransform.blur - newTransform.blur) > 0.05;

      if (hasChanged) {
        const transform = `translate3d(0, ${newTransform.translateY.toFixed(2)}px, 0) scale(${newTransform.scale.toFixed(4)}) rotate(${newTransform.rotation.toFixed(2)}deg)`;
        const filter = newTransform.blur > 0 ? `blur(${newTransform.blur.toFixed(2)}px)` : "";

        card.style.transform = transform;
        card.style.filter = filter;

        lastTransformsRef.current.set(i, newTransform);
      }

      if (i === totalCards - 1) {
        const isInView = scrollTop >= pinStart && scrollTop <= pinEnd;
        if (isInView && !stackCompletedRef.current) {
          stackCompletedRef.current = true;
          onStackComplete?.();
        } else if (!isInView && stackCompletedRef.current) {
          stackCompletedRef.current = false;
        }
      }
    });

    isUpdatingRef.current = false;
  }, [
    itemScale,
    itemStackDistance,
    stackPosition,
    baseScale,
    rotationAmount,
    blurAmount,
    onStackComplete,
    calculateProgress,
    parsePercentage,
    getScrollData,
  ]);

  const handleScroll = useCallback(() => {
    updateCardTransforms();
  }, [updateCardTransforms]);

  const setupLenis = useCallback(() => {
    // Lenis is now provided globally via LenisProvider in layout.tsx.
    // Creating a local Lenis instance here causes scroll-jacking conflicts and lag.
  }, []);

  useIsomorphicLayoutEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller && !useWindowScroll) return;

    const cards = Array.from(
      (useWindowScroll
        ? document.querySelectorAll(".scroll-stack-card")
        : scroller
        ? scroller.querySelectorAll(".scroll-stack-card")
        : []) as NodeListOf<HTMLElement>
    );

    cardsRef.current = cards;
    const transformsCache = lastTransformsRef.current;

    cards.forEach((card, i) => {
      if (i < cards.length - 1) {
        card.style.marginBottom = `${itemDistance}px`;
      }
      card.style.willChange = "transform";
      card.style.transformOrigin = "top center";
      card.style.backfaceVisibility = "hidden";
      card.style.transform = "translateZ(0)";
      card.style.webkitTransform = "translateZ(0)";
      card.style.zIndex = `${(i + 1) * 10}`;
      card.style.position = "relative";
    });

    cacheElementOffsets();
    setupLenis();
    updateCardTransforms();

    const onResize = () => {
      cacheElementOffsets();
      updateCardTransforms();
    };

    const onNativeScroll = () => {
      updateCardTransforms();
    };

    if (useWindowScroll) {
      window.addEventListener("scroll", onNativeScroll, { passive: true });
      window.addEventListener("resize", onResize, { passive: true });
    }

    return () => {
      if (useWindowScroll) {
        window.removeEventListener("scroll", onNativeScroll);
        window.removeEventListener("resize", onResize);
      }
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      stackCompletedRef.current = false;
      cardsRef.current = [];
      cardOffsetsRef.current = [];
      transformsCache.clear();
      isUpdatingRef.current = false;
    };
  }, [
    itemDistance,
    itemScale,
    itemStackDistance,
    stackPosition,
    scaleEndPosition,
    baseScale,
    scaleDuration,
    rotationAmount,
    blurAmount,
    useWindowScroll,
    onStackComplete,
    setupLenis,
    cacheElementOffsets,
    updateCardTransforms,
  ]);

  return (
    <div className={`scroll-stack-scroller ${className}`.trim()} ref={scrollerRef}>
      <div className="scroll-stack-inner">
        {children}
        {/* Spacer so the last pin can release cleanly */}
        <div className="scroll-stack-end" />
      </div>
    </div>
  );
};

export default ScrollStack;

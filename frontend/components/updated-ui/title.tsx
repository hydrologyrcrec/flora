"use client";

import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";

type TitleProps = {
  name: string;
  titleStyle?: string;
  titleHeadingVariant: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  titleScrollOnHover?: boolean;
};

type TitleScrollStyle = CSSProperties & {
  "--title-scroll-distance": string;
};

export default function Title({
  name,
  titleStyle = "",
  titleHeadingVariant: Heading,
  titleScrollOnHover = false,
}: TitleProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const [scrollDistance, setScrollDistance] = useState(0);

  useLayoutEffect(() => {
    if (!titleScrollOnHover) {
      return;
    }

    const viewportElement = viewportRef.current;
    const textElement = textRef.current;

    if (!viewportElement || !textElement) {
      return;
    }

    const observedViewport: HTMLDivElement = viewportElement;

    const observedText: HTMLSpanElement = textElement;

    function updateScrollDistance() {
      setScrollDistance(
        Math.max(0, observedText.scrollWidth - observedViewport.clientWidth),
      );
    }

    updateScrollDistance();

    const frameId = requestAnimationFrame(updateScrollDistance);

    const resizeObserver = new ResizeObserver(updateScrollDistance);

    resizeObserver.observe(observedViewport);

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
    };
  }, [name, titleScrollOnHover]);

  // Keeps every existing non-scrolling Title usage exactly unchanged.
  if (!titleScrollOnHover) {
    return <Heading className={titleStyle}>{name}</Heading>;
  }

  const canScroll = scrollDistance > 0;

  const scrollStyle: TitleScrollStyle | undefined = canScroll
    ? {
        "--title-scroll-distance": `-${scrollDistance}px`,
      }
    : undefined;

  return (
    <div
      ref={viewportRef}
      className="title-scroll-viewport min-w-0 w-full hide-scrollbar overflow-hidden"
    >
      <Heading className={`m-0 whitespace-nowrap ${titleStyle}`}>
        <span
          ref={textRef}
          className={
            canScroll ? "title-hover-scroll inline-block" : "inline-block"
          }
          style={scrollStyle}
        >
          {name}
        </span>
      </Heading>
    </div>
  );
}

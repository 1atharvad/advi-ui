import {
  useState,
  useRef,
  useEffect,
  useCallback,
  type ReactNode,
  type TouchEvent,
} from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { clamp } from "@/lib/utils";
import { Button } from "./button";

export interface CarouselProps {
  children: ReactNode[];
  index?: number;
  defaultIndex?: number;
  onChange?: (index: number) => void;
  loop?: boolean;
  autoPlay?: boolean;
  autoPlayInterval?: number;
  showArrows?: boolean;
  showDots?: boolean;
  className?: string;
}

export const Carousel = ({
  children,
  index,
  defaultIndex = 0,
  onChange,
  loop = false,
  autoPlay = false,
  autoPlayInterval = 4000,
  showArrows = true,
  showDots = true,
  className,
}: CarouselProps) => {
  const slides = children;
  const count = slides.length;
  const isControlled = index !== undefined;
  const [localIndex, setLocalIndex] = useState(clamp(defaultIndex, 0, count - 1));
  const currentIndex = clamp(isControlled ? index : localIndex, 0, count - 1);
  const touchStartX = useRef<number | null>(null);

  const goTo = useCallback(
    (next: number) => {
      const resolved = loop ? (next + count) % count : clamp(next, 0, count - 1);
      if (!isControlled) setLocalIndex(resolved);
      onChange?.(resolved);
    },
    [count, loop, isControlled, onChange]
  );

  const goPrev = useCallback(() => goTo(currentIndex - 1), [goTo, currentIndex]);
  const goNext = useCallback(() => goTo(currentIndex + 1), [goTo, currentIndex]);

  useEffect(() => {
    if (!autoPlay || count <= 1) return;
    const id = setInterval(goNext, autoPlayInterval);
    return () => clearInterval(id);
  }, [autoPlay, autoPlayInterval, goNext, count]);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(deltaX) < 40) return;
    if (deltaX > 0) goPrev();
    else goNext();
  };

  const canGoPrev = loop || currentIndex > 0;
  const canGoNext = loop || currentIndex < count - 1;

  return (
    <div
      className={cn("vi-carousel-root", className)}
      role="region"
      aria-roledescription="carousel"
    >
      <div
        className="vi-carousel-viewport"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="vi-carousel-track"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {slides.map((slide, i) => (
            <div
              key={i}
              className="vi-carousel-slide"
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              aria-hidden={i !== currentIndex}
              inert={i !== currentIndex ? ("" as unknown as true) : undefined}
            >
              {slide}
            </div>
          ))}
        </div>
      </div>

      {showArrows && count > 1 && (
        <>
          <Button
            variant="outline"
            size="icon"
            className="vi-carousel-arrow vi-carousel-arrow-prev"
            onClick={goPrev}
            disabled={!canGoPrev}
            aria-label="Previous slide"
          >
            <ChevronLeft size={16} aria-hidden="true" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="vi-carousel-arrow vi-carousel-arrow-next"
            onClick={goNext}
            disabled={!canGoNext}
            aria-label="Next slide"
          >
            <ChevronRight size={16} aria-hidden="true" />
          </Button>
        </>
      )}

      {showDots && count > 1 && (
        <div className="vi-carousel-dots">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              className={cn(
                "vi-carousel-dot",
                i === currentIndex && "vi-carousel-dot-active"
              )}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === currentIndex}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

Carousel.displayName = "Carousel";

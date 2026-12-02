"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface CarouselProps {
  children: React.ReactNode;
  className?: string;
}

interface CarouselItemProps {
  children: React.ReactNode;
  className?: string;
}

interface CarouselPaginationProps {
  total: number;
  current: number;
  onPageChange: (index: number) => void;
  className?: string;
}

export function Carousel({ children, className }: CarouselProps) {
  return (
    <div className={cn("relative w-full", className)}>
      <div className="overflow-hidden">{children}</div>
    </div>
  );
}

export function CarouselContent({
  children,
  className,
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={cn(
        "flex transition-transform duration-500 ease-in-out",
        className,
      )}
      style={style}
    >
      {children}
    </div>
  );
}

export function CarouselItem({ children, className }: CarouselItemProps) {
  return (
    <div className={cn("min-w-0 shrink-0 grow-0 basis-full", className)}>
      {children}
    </div>
  );
}

export function CarouselPagination({
  total,
  current,
  onPageChange,
  className,
}: CarouselPaginationProps) {
  return (
    <div className={cn("flex justify-center gap-2 mt-6", className)}>
      {Array.from({ length: total }).map((_, index) => (
        <button
          key={index}
          onClick={() => onPageChange(index)}
          className={cn(
            "h-2 w-2 rounded-full transition-all duration-300",
            index === current
              ? "bg-white w-8"
              : "bg-white/50 hover:bg-white/75",
          )}
          aria-label={`Go to page ${index + 1}`}
        />
      ))}
    </div>
  );
}

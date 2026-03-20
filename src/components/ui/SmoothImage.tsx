"use client";

import { useState } from "react";
import Image, { ImageProps } from "next/image";
import { cn } from "@/lib/utils";

interface SmoothImageProps extends ImageProps {
  wrapperClassName?: string;
}

export function SmoothImage({ wrapperClassName, className, ...props }: SmoothImageProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={cn("overflow-hidden", wrapperClassName)}>
      <Image
        {...props}
        className={cn(
          "transition-opacity duration-700 ease-out",
          loaded ? "opacity-100" : "opacity-0",
          className
        )}
        onLoad={() => setLoaded(true)}
      />
    </div>
  );
}

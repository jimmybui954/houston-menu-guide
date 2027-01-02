import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";
import { LOCAL_DISH_IMAGE_URL, getCategoryImageUrl, getDishImageUrl } from "@/utils/dishImage";

interface DishImageProps {
  /** English dish name, used to pick a matching photo. */
  name: string;
  /** English category name, used to pick a matching photo. */
  category?: string;
  /** The dish's own photo, if it has one; placeholders are ignored. */
  image?: string | null;
  alt: string;
  /** Set for a photo visible as soon as the page opens; every other photo loads lazily. */
  eager?: boolean;
  className?: string;
}

function DishImageChain({ sources, alt, eager, className }: {
  sources: string[];
  alt: string;
  eager: boolean;
  className: string | undefined;
}) {
  const [failed, setFailed] = useState(0);
  const ref = useRef<HTMLImageElement>(null);
  const src = sources[failed];

  // An image can fail before the page becomes interactive, when no error handler is attached yet.
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0 && img.currentSrc !== "") {
      setFailed((count) => count + 1);
    }
  }, [src]);

  // Every source failed: show no picture rather than a broken-image icon.
  if (src === undefined) return null;

  return (
    <img
      ref={ref}
      src={src}
      alt={alt}
      width={800}
      height={600}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onError={() => setFailed((count) => count + 1)}
      className={cn("aspect-4/3 w-full bg-muted object-cover", className)}
    />
  );
}

/**
 * A dish photo that always shows something appetizing: the dish's own photo, else a photo matched
 * to its name and category, and if that fails to load, a category photo and then a local one.
 */
export function DishImage({ name, category, image, alt, eager = false, className }: DishImageProps) {
  const primary = getDishImageUrl(name, category, image);
  const sources = [...new Set([primary, getCategoryImageUrl(category), LOCAL_DISH_IMAGE_URL])];
  return (
    <DishImageChain
      key={primary}
      sources={sources}
      alt={alt}
      eager={eager}
      className={className}
    />
  );
}

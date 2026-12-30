import Image from "next/image";
import type { CSSProperties } from "react";
import { IMAGES, type ImageName } from "@/lib/images";

type Props = {
  name: ImageName;
  alt: string;
  style?: CSSProperties;
  /** Rendered width hint for the responsive srcset. Defaults to half the screen on desktop. */
  sizes?: string;
  /** Above-the-fold images: load eagerly with high priority. */
  eager?: boolean;
  className?: string;
  "data-m"?: string;
};

/** A design photo, optimised by next/image but laid out exactly like the design's plain <img>. */
export function Img({ name, alt, style, sizes = "(max-width: 900px) 100vw, 50vw", eager, className, ...rest }: Props) {
  return (
    <Image
      src={IMAGES[name]}
      alt={alt}
      sizes={sizes}
      style={style}
      className={className}
      {...(eager ? { loading: "eager" as const, fetchPriority: "high" as const } : {})}
      {...rest}
    />
  );
}

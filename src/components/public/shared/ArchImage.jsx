import React from "react";
import Image from "next/image";
import { EightPointStarSvg } from "@/components/home/OrnamentalDivider";

/**
 * Reusable arch-framed image with overlapping rotating 8-point gold star badge (`as-arch` + `as-picstar`).
 */
export default function ArchImage({
  src,
  alt,
  heightClass = "h-[360px] sm:h-[460px]",
  starPosition = "start",
}) {
  const starPosClass =
    starPosition === "end" ? "-end-2 bottom-0" : "-start-2 bottom-0";

  return (
    <div className="relative as-picwrap-pat px-3 pt-3 pb-6">
      <figure className={`as-arch relative z-10 w-full ${heightClass} m-0`}>
        <div className="relative w-full h-full rounded-[999px_999px_28px_28px] overflow-hidden shadow-[0_30px_70px_-30px_rgba(8,27,51,0.45)]">
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 1024px) 100vw, 460px"
            className="object-cover"
          />
        </div>
      </figure>

      <div
        aria-hidden="true"
        className={`absolute ${starPosClass} z-20 w-20 h-20 sm:w-24 sm:h-24 text-[#C79A3E] opacity-90`}
      >
        <EightPointStarSvg className="as-picstar w-full h-full" />
      </div>
    </div>
  );
}

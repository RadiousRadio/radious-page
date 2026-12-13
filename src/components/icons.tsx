import type { JSX } from "solid-js";

/**
 * SSR-safe Phosphor icons.
 *
 * phosphor-solid's runtime calls a client-only Solid API at import time,
 * which crashes the static prerender. We only need a handful of glyphs, so the
 * official Phosphor path geometry (MIT licensed) is inlined here in a
 * plain SVG wrapper. Paths are copied verbatim from phosphor-solid's
 * icon templates (fill weight for the filled marks, bold 24-stroke
 * polyline for Check).
 *
 * No prop destructuring and no attribute spread: both break Solid's
 * hydration for inline SVG (mismatched node trees between SSR + client).
 */

type IconProps = {
  size?: number;
  class?: string;
};

export function ChatCircleDots(props: IconProps): JSX.Element {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      width={props.size ?? 24}
      height={props.size ?? 24}
      fill="currentColor"
      class={props.class}
      aria-hidden="true"
    >
      <path d="M128.00146,24.00781A104.01819,104.01819,0,0,0,36.814,178.03906l-8.55468,29.90625a15.995,15.995,0,0,0,19.78125,19.78125l29.91406-8.53125a104.00785,104.00785,0,1,0,50.04687-195.1875ZM80.00049,140a12,12,0,1,1,12-12A12,12,0,0,1,80.00049,140Zm48,0a12,12,0,1,1,12-12A12,12,0,0,1,128.00049,140Zm48,0a12,12,0,1,1,12-12A12,12,0,0,1,176.00049,140Z" />
    </svg>
  );
}

export function Phone(props: IconProps): JSX.Element {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      width={props.size ?? 24}
      height={props.size ?? 24}
      fill="currentColor"
      class={props.class}
      aria-hidden="true"
    >
      <path d="M221.97168,158.42676l-46.83789-20.07324a15.95139,15.95139,0,0,0-15.17871,1.39453l-25.043,16.69336A76.54083,76.54083,0,0,1,99.707,121.3916l.00195-.00195,16.63477-25.418a15.96924,15.96924,0,0,0,1.32031-15.06641L97.57227,34.02734a16.02839,16.02839,0,0,0-16.65235-9.583A56.07029,56.07029,0,0,0,32,80c0,79.40234,64.59766,144,144,144a56.07032,56.07032,0,0,0,55.55566-48.9209A16.03476,16.03476,0,0,0,221.97168,158.42676Z" />
    </svg>
  );
}

export function Check(props: IconProps): JSX.Element {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      width={props.size ?? 24}
      height={props.size ?? 24}
      fill="none"
      class={props.class}
      aria-hidden="true"
    >
      <polyline
        points="216 72.005 104 184 48 128.005"
        fill="none"
        stroke="currentColor"
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="24"
      />
    </svg>
  );
}

/**
 * Discord's mark (the "Clyde" glyph), from Discord's brand kit, in
 * currentColor so it takes the button's own text colour — dark on the
 * orange primary, light on the glass secondary. Discord's guidelines allow
 * the glyph for "join us on Discord" links; they ask only that it is not
 * altered or used to imply a partnership.
 */
export function DiscordLogo(props: IconProps): JSX.Element {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 127.14 96.36"
      width={props.size ?? 24}
      height={((props.size ?? 24) * 96.36) / 127.14}
      fill="currentColor"
      class={props.class}
      aria-hidden="true"
    >
      <path d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21h0A105.73,105.73,0,0,0,32.71,96.36,77.7,77.7,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a75.57,75.57,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a68.68,68.68,0,0,1-10.87,5.19,77,77,0,0,0,6.89,11.1A105.25,105.25,0,0,0,126.6,80.22h0C129.24,52.84,122.09,29.11,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,46,53.89,53,48.84,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.25,60,73.25,53s5-12.74,11.44-12.74S96.23,46,96.12,53,91.08,65.69,84.69,65.69Z" />
    </svg>
  );
}

/**
 * Logo — the "nuaj" mark, traced from the official file
 * (images/NUAJ/LOGO/PNG/NUAJ logo.png), with its thick-and-thin brush line.
 *
 *  <Logo />      the finished mark (header, labels)
 *  <SewnLogo />  the same mark, drawn progressively. Put it inside an <svg>
 *                and animate [data-logo-stroke] strokeDashoffset 1000 → 0;
 *                [data-logo-dot] is the dot of the j.
 *
 * Both use `currentColor`, so set the colour with CSS `color:`.
 * app/icon.svg and app/apple-icon.png hold the same shape.
 */
import type { SVGProps } from "react";

export const LOGO_VIEWBOX = "0 0 1120 1070";
/** The outline of the lettering (the second part is the hole in the "a"). */
const LOGO_SHAPE =
  "M627 114C578 119 544 153 516 189C465 256 422 329 400 412C396 426 375 494 350 485C340 481 335 468 332 458C325 436 325 412 323 389C316 312 314 223 260 162C236 135 201 121 166 134C130 147 89 178 63 207C35 238 16 276 7 317C4 329 2 341 2 353C-1 394 1 556 15 590C17 596 22 602 29 604C41 607 50 597 54 587C57 580 58 553 59 543C64 458 57 376 93 297C104 275 118 251 142 241C166 231 192 246 208 263C283 343 232 545 355 580C376 586 398 586 418 577C463 557 481 506 490 462C508 376 517 280 577 211C589 198 601 186 619 182C627 180 635 180 643 182C658 185 671 192 681 202C700 221 731 275 717 303C702 334 660 351 630 364C597 380 559 396 535 425C494 476 518 543 567 578C597 600 634 607 670 596C743 576 788 503 805 433C813 404 810 377 829 351C834 343 841 336 849 330C870 315 952 272 974 268C989 265 1002 268 1012 280C1014 282 1016 285 1017 288C1019 294 1020 300 1021 306C1028 335 1033 364 1036 393C1052 523 1043 655 1009 781C1003 803 996 825 988 846C984 859 979 871 975 884C964 924 959 977 972 1017C990 1072 1038 1094 1070 1036C1098 985 1102 925 1108 869C1111 843 1114 817 1116 790C1126 665 1115 538 1105 413C1103 387 1101 361 1099 334C1098 318 1098 301 1096 285C1064 52 894 286 810 261C798 257 788 249 781 239C770 225 764 209 754 194C727 151 682 108 627 114ZM713 358C700 359 686 369 675 376C655 390 635 406 624 428C607 460 617 514 663 509C705 504 729 440 736 404C738 393 741 380 736 369C732 359 723 356 713 358Z";
const LOGO_DOT =
  "M1002 2C995 4 991 10 987 15C971 45 998 92 1030 79C1036 77 1041 72 1045 66C1068 38 1030 -8 1002 2Z";
/** The pen's route through the letters. Never visible: it uncovers the shape. */
const LOGO_ROUTE =
  "M33 640C28 560 22 420 40 330C62 240 120 182 190 182C262 182 278 290 290 400C302 500 325 535 365 535C420 535 432 480 450 400C480 260 545 147 634 147C710 147 768 240 768 305C765 350 700 365 640 395C580 425 562 455 562 485C565 525 600 555 640 555C710 555 765 470 775 390C782 330 800 300 850 285C920 255 960 222 1020 222C1060 235 1062 290 1070 390C1090 640 1080 760 1040 900C1032 930 1028 1010 1026 1095";
const ROUTE_WIDTH = 150; // wide enough to uncover the thickest part of the line

type LogoProps = SVGProps<SVGSVGElement> & {
  /** Accessible name. Pass "" when the logo is decorative. */
  title?: string;
};

export default function Logo({ title = "Nuaj Studio", ...props }: LogoProps) {
  return (
    <svg
      viewBox={LOGO_VIEWBOX}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      fill="currentColor"
      {...props}
    >
      {title ? <title>{title}</title> : null}
      <path d={LOGO_SHAPE} fillRule="evenodd" />
      <path d={LOGO_DOT} />
    </svg>
  );
}

/** `id` must be unique on the page (it names the mask). */
export function SewnLogo({ id }: { id: string }) {
  return (
    <>
      <mask id={id} maskUnits="userSpaceOnUse" x="-20" y="-20" width="1160" height="1110">
        <path d={LOGO_ROUTE} pathLength={1000} data-logo-stroke fill="none" stroke="#fff" strokeWidth={ROUTE_WIDTH} strokeLinejoin="round" />
      </mask>
      <g mask={`url(#${id})`}>
        <path d={LOGO_SHAPE} fillRule="evenodd" fill="currentColor" />
      </g>
      <path d={LOGO_DOT} data-logo-dot fill="currentColor" />
    </>
  );
}

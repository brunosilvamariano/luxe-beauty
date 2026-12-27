import type { SVGProps } from 'react';
import {
  ArrowUpRight as LucideArrowUpRight,
  ArrowLeft as LucideArrowLeft,
  ArrowRight as LucideArrowRight,
  Check as LucideCheck,
  Plus as LucidePlus,
  ChevronDown as LucideChevronDown,
  Layers3 as LucideLayers3,
  Navigation as LucideNavigation,
  Star as LucideStar,
  Phone as LucidePhone,
  MapPin as LucideMapPin,
  UserRound as LucideUserRound,
  CalendarHeart as LucideCalendarHeart,
  Sparkles as LucideSparkles,
  Flower2 as LucideFlower2,
  House as LucideHouse,
  CalendarDays as LucideCalendarDays,
  CircleHelp as LucideCircleHelp,
  MessagesSquare as LucideMessagesSquare,
  Eye as LucideEye,
  ScanFace as LucideScanFace,
  Feather as LucideFeather,
  CircleCheck as LucideCircleCheck,
  Images as LucideImages,
  ZoomIn as LucideZoomIn,
  X as LucideX,
  Pause as LucidePause,
  Play as LucidePlay,
  type LucideIcon,
} from 'lucide-react';

type IconProps = SVGProps<SVGSVGElement> & { size?: number };
function linearIcon(Component: LucideIcon) {
  return function SiteIcon({ size = 20, ...props }: IconProps) {
    return (
      <Component
        size={size}
        strokeWidth={1.5}
        aria-hidden="true"
        focusable="false"
        {...props}
      />
    );
  };
}
export const ArrowUpRight = /* @__PURE__ */ linearIcon(LucideArrowUpRight);
export const ArrowLeft = /* @__PURE__ */ linearIcon(LucideArrowLeft);
export const ArrowRight = /* @__PURE__ */ linearIcon(LucideArrowRight);
export const Check = /* @__PURE__ */ linearIcon(LucideCheck);
export const Plus = /* @__PURE__ */ linearIcon(LucidePlus);
export const ChevronDown = /* @__PURE__ */ linearIcon(LucideChevronDown);
export const Layers3 = /* @__PURE__ */ linearIcon(LucideLayers3);
export const Navigation = /* @__PURE__ */ linearIcon(LucideNavigation);
export const Star = /* @__PURE__ */ linearIcon(LucideStar);
export const Phone = /* @__PURE__ */ linearIcon(LucidePhone);
export const MapPin = /* @__PURE__ */ linearIcon(LucideMapPin);
export const UserRound = /* @__PURE__ */ linearIcon(LucideUserRound);
export const CalendarHeart = /* @__PURE__ */ linearIcon(LucideCalendarHeart);
export const Sparkles = /* @__PURE__ */ linearIcon(LucideSparkles);
export const Flower2 = /* @__PURE__ */ linearIcon(LucideFlower2);
export const House = /* @__PURE__ */ linearIcon(LucideHouse);
export const CalendarDays = /* @__PURE__ */ linearIcon(LucideCalendarDays);
export const CircleHelp = /* @__PURE__ */ linearIcon(LucideCircleHelp);
export const MessagesSquare = /* @__PURE__ */ linearIcon(LucideMessagesSquare);
export const Eye = /* @__PURE__ */ linearIcon(LucideEye);
export const ScanFace = /* @__PURE__ */ linearIcon(LucideScanFace);
export const Feather = /* @__PURE__ */ linearIcon(LucideFeather);
export const CircleCheck = /* @__PURE__ */ linearIcon(LucideCircleCheck);

export const Images = /* @__PURE__ */ linearIcon(LucideImages);
export const ZoomIn = /* @__PURE__ */ linearIcon(LucideZoomIn);
export const X = /* @__PURE__ */ linearIcon(LucideX);
export const Pause = /* @__PURE__ */ linearIcon(LucidePause);
export const Play = /* @__PURE__ */ linearIcon(LucidePlay);

export default function WhatsAppIcon({ size = 20, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M20.5 3.5A11.9 11.9 0 0 0 12 0C5.4 0 0 5.4 0 12c0 2.1.6 4.2 1.6 6L0 24l6.2-1.6A12 12 0 0 0 24 12c0-3.2-1.2-6.2-3.5-8.5ZM12 22a10 10 0 0 1-5.1-1.4l-.4-.2-3.7 1 1-3.6-.3-.4A10 10 0 1 1 12 22Zm5.5-7.5c-.3-.1-1.8-.9-2-.9-.3-.1-.5-.1-.7.2l-.9 1.1c-.2.2-.3.2-.6.1-1.8-.9-3-1.7-4.2-3.7-.3-.5.3-.4.9-1.6.1-.2 0-.4 0-.6l-.9-2c-.2-.5-.5-.4-.7-.4h-.6c-.2 0-.5.1-.8.4C5 9.2 6.5 12 8 13.8c2.8 3.3 5.4 4 6.8 4.3 1 .1 2-.3 2.6-1 .3-.4.7-1.3.7-1.7 0-.4-.3-.6-.6-.9Z" />
    </svg>
  );
}

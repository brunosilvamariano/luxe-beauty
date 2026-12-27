import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement> & { size?: number };
function Icon({ size = 20, children, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}
export function ArrowUpRight(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M7 17 17 7M7 7h10v10" />
    </Icon>
  );
}
export function ArrowLeft(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="m12 19-7-7 7-7M5 12h14" />
    </Icon>
  );
}
export function ArrowRight(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="m12 5 7 7-7 7M5 12h14" />
    </Icon>
  );
}
export function Check(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="m5 12 4 4L19 6" />
    </Icon>
  );
}
export function Plus(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M12 5v14M5 12h14" />
    </Icon>
  );
}
export function Layers3(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="m12 3 10 5-10 5L2 8l10-5ZM2 12l10 5 10-5M2 16l10 5 10-5" />
    </Icon>
  );
}
export function Navigation(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="m3 10 18-7-7 18-4-7-7-4Z" />
    </Icon>
  );
}
export function Star(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z" />
    </Icon>
  );
}
export function Phone(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="m8 3 2 5-3 2a14 14 0 0 0 7 7l2-3 5 2v3a2 2 0 0 1-2 2C9.6 21 3 14.4 3 5a2 2 0 0 1 2-2h3Z" />
    </Icon>
  );
}
export function MapPin(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </Icon>
  );
}
export function Profile(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="9" r="3" />
      <path d="M6.5 19a5.5 5.5 0 0 1 11 0" />
    </Icon>
  );
}
export function CalendarCheck(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="3" y="5" width="18" height="16" rx="4" />
      <path d="M8 3v4m8-4v4M3 11h18m-13 5 3 3 5-5" />
    </Icon>
  );
}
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

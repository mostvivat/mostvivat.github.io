import { siGithub } from "simple-icons";
import Link from "next/link";

export function Brand() {
  return (
    <Link className="brand" href="/#overview" aria-label="Vivat home">
      <svg width="36" height="34" viewBox="0 0 40 36" fill="none" aria-hidden="true">
        <path d="M0 3H10L21 23L16 33Z" fill="#795AFA" />
        <path d="M27 3H38L21 33H16L13.5 28Z" fill="#B6A4FF" />
        <path d="M27 3H38L21 33H16Z" fill="#9880FF" />
      </svg>
      Vivat<span>.</span>
    </Link>
  );
}

export function GitHub({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={siGithub.path} />
    </svg>
  );
}

export function LinkedIn() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.6 2H3.4C2.62 2 2 2.62 2 3.4v17.2c0 .78.62 1.4 1.4 1.4h17.2c.78 0 1.4-.62 1.4-1.4V3.4c0-.78-.62-1.4-1.4-1.4ZM8 19H5V9.5h3V19ZM6.5 8.2a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5ZM19 19h-3v-4.66c0-1.12-.04-2.56-1.6-2.56-1.62 0-1.87 1.22-1.87 2.48V19h-3V9.5h2.88v1.3h.04c.4-.76 1.38-1.56 2.84-1.56 3.05 0 3.71 2 3.71 4.61Z" />
    </svg>
  );
}

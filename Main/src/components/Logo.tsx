import Link from "next/link";
import Image from "next/image";

interface LogoProps {
  className?: string;
  showText?: boolean;
}

export function Logo({ className = "", showText = true }: LogoProps) {
  return (
    <Link href="/" className={`flex items-center ${className}`}>
      <Image
        src="/taxidia-logo.png"
        alt="Taxidia Hotels & Holidays"
        width={showText ? 180 : 120}
        height={showText ? 45 : 30}
        className={`h-8 w-auto ${showText ? "sm:h-10" : "h-6"}`}
        priority
      />
    </Link>
  );
}

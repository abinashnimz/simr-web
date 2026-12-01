import Image from "next/image";
import Link from "next/link";

interface LogoProps {
  className?: string;
  width?: number;
  height?: number;
  linkClassName?: string;
}

export default function Logo({
  className = "h-10 md:h-[64px] w-auto object-contain py-1 md:py-3",
  width = 174,
  height = 64,
  linkClassName,
}: LogoProps) {
  return (
    <Link href="/" aria-label="Home" className={linkClassName}>
      <Image
        src="/images/SIMR-LOGO.png"
        alt="SIMR Logo"
        width={width}
        height={height}
        priority
        draggable={false}
        className={className}
      />
    </Link>
  );
}

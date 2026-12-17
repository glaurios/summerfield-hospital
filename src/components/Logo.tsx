import Image from "next/image";
import Link from "next/link";

export function Logo({ onDark = false }: { onDark?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5 no-underline" aria-label="Summerfield Medical Centre, home">
      <Image src="/images/emblem.webp" alt="" width={44} height={44} className="size-10 sm:size-11" priority />
      <span className="leading-none">
        <span className={`block text-lg font-extrabold tracking-tight sm:text-xl ${onDark ? "text-white" : "text-brand-800"}`}>
          SUMMER<span className={onDark ? "text-brand-200" : "text-sky-700"}>FIELD</span>
        </span>
        <span className={`block text-[0.7rem] font-bold tracking-[0.18em] ${onDark ? "text-brand-100" : "text-brand-600"}`}>
          MEDICAL CENTRE
        </span>
      </span>
    </Link>
  );
}

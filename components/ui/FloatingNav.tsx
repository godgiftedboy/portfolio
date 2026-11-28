import Link from "next/link";
import { cn } from "@/lib/utils";

export const FloatingNav = ({
  navItems,
  className,
}: {
  navItems: { name: string; link: string }[];
  className?: string;
}) => (
  <nav
    aria-label="Main navigation"
    className={cn("fixed z-50 top-4 inset-x-0 mx-auto flex w-fit max-w-[calc(100%-2rem)] flex-wrap items-center justify-center gap-x-1 rounded-xl border border-white/15 bg-[#111928]/95 px-2 py-1 shadow-lg backdrop-blur-md sm:gap-x-4 sm:px-6 sm:py-2", className)}
  >
    {navItems.map((item) => (
      <Link key={item.link} href={item.link} className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md px-1 text-sm text-white hover:text-purple sm:px-2 sm:text-base">
        {item.name}
      </Link>
    ))}
  </nav>
);

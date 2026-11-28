import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const MagicButton = ({
  title,
  icon,
  position,
  handleClick,
  otherClasses,
  href,
  disabled = false,
}: {
  title: string;
  icon: ReactNode;
  position: string;
  handleClick?: () => void;
  otherClasses?: string;
  href?: string;
  disabled?: boolean;
}) => {
  const className = "relative inline-flex min-h-12 w-full max-w-full overflow-hidden rounded-lg p-[1px] sm:w-60 disabled:cursor-wait disabled:opacity-70";
  const content = (
    <>
      <span aria-hidden="true" className="pointer-events-none absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]" />
      <span className={cn("relative gap-2 inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-slate-950 px-4 py-3 text-base font-medium text-white", otherClasses)}>
        {position === "left" && <span aria-hidden="true">{icon}</span>}
        {title}
        {position === "right" && <span aria-hidden="true">{icon}</span>}
      </span>
    </>
  );

  return href ? (
    <a href={href} className={className}>{content}</a>
  ) : (
    <button type="button" className={className} onClick={handleClick} disabled={disabled}>{content}</button>
  );
};

export default MagicButton;

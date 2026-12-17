import { cn } from "@/lib/utils";

export const TextGenerateEffect = ({
  words,
  className,
  duration = 0.5,
}: {
  words: string;
  className?: string;
  duration?: number;
}) => (
  <h1 className={cn("font-bold leading-tight tracking-tight", className)}>
    <span className="sr-only">{words}</span>
    <span aria-hidden="true">
      {words.split(" ").map((word, index) => (
        <span key={`${word}-${index}`} className={cn("hero-word", index > 3 ? "text-purple" : "text-white")} style={{ animationDelay: `${index * 0.1}s`, animationDuration: `${duration}s` }}>
          {word}{" "}
        </span>
      ))}
    </span>
  </h1>
);

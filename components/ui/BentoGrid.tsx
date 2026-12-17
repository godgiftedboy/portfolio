"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { GridGlobe } from "./GridGlobe";
import MagicButton from "./MagicButton";
import { IoCopyOutline } from "react-icons/io5";

export const BentoGrid = ({ className, children }: { className?: string; children?: ReactNode }) => (
  <div className={cn("grid grid-cols-1 md:grid-cols-6 lg:grid-cols-5 gap-4 lg:gap-8 mx-auto", className)}>{children}</div>
);

export const BentoGridItem = ({
  className, title, description, body, id, img, imgClassName, titleClassName, spareImg,
}: {
  className?: string;
  title?: ReactNode;
  description?: ReactNode;
  body?: ReactNode;
  id: number;
  img?: string;
  imgClassName?: string;
  titleClassName?: string;
  spareImg?: string;
}) => {
  const [copyState, setCopyState] = useState<"idle" | "copying" | "copied" | "error">("idle");
  const email = "rajprajapati12321@gmail.com";

  const handleCopy = async () => {
    setCopyState("copying");
    try {
      await navigator.clipboard.writeText(email);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }
  };

  return (
    <div className={cn("min-w-0 relative overflow-hidden rounded-3xl border border-white/10 bg-[#04071d]", id === 6 && "bg-gradient-to-br from-purple/20 to-[#04071d]", className)}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {img && <img src={img} alt="" className={cn("object-cover object-center opacity-50", imgClassName)} />}
        {spareImg && <img src={spareImg} alt="" className="absolute right-0 bottom-0 max-h-full object-contain opacity-30" />}
      </div>
      <div className={cn("relative h-full min-h-48 flex flex-col p-6 lg:p-8", titleClassName)}>
        {description && <p className="text-white-100 text-base mb-2">{description}</p>}
        <h3 className="font-bold text-xl lg:text-2xl leading-snug">{title}</h3>
        {body && <p className="mt-3 text-base leading-relaxed text-white-100">{body}</p>}
        {id === 2 && <GridGlobe />}
        {id === 3 && (
          <ul aria-label="Technology stack" className="flex flex-wrap gap-2 mt-6">
            {["Flutter", "Riverpod", "Dart", "Node.js", "Firebase", "PostgreSQL"].map((technology) => (
              <li key={technology} className="rounded-lg bg-[#10132e] px-3 py-2 text-sm">{technology}</li>
            ))}
          </ul>
        )}
        {id === 6 && (
          <div className="mt-6 w-full">
            <MagicButton
              title={copyState === "copying" ? "Copying…" : copyState === "copied" ? "Email copied!" : "Copy my email address"}
              icon={<IoCopyOutline />}
              position="left"
              handleClick={handleCopy}
              disabled={copyState === "copying"}
              otherClasses="bg-[#161a31]"
            />
            <p role="status" className="min-h-12 mt-3 text-sm text-white-100 break-words">
              {copyState === "error" ? "Copy failed. Use the email link below." : copyState === "copied" ? "Email address copied to your clipboard." : ""}
            </p>
            <a href={`mailto:${email}`} className="inline-block max-w-full break-all rounded text-sm text-purple underline underline-offset-4">{email}</a>
          </div>
        )}
      </div>
    </div>
  );
};

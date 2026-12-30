import type { ReactNode } from "react";

/** Brand accent for section headings: the highlighted words of a title. */
export function GradientText({ children }: { children: ReactNode }) {
  return (
    <span className="bg-gradient-to-r from-[#d9770a] to-[#9a3d0a] bg-clip-text text-transparent">{children}</span>
  );
}

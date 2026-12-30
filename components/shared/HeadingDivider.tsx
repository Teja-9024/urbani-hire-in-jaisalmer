import { cn } from "@/lib/utils";

/** Line, diamond, line: the small mark under a section heading. */
export function HeadingDivider({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center gap-2", className)} aria-hidden="true">
      <span className="h-px w-12 bg-gradient-to-r from-transparent to-primary" />
      <span className="h-2 w-2 rotate-45 bg-primary" />
      <span className="h-px w-12 bg-gradient-to-l from-transparent to-primary" />
    </div>
  );
}

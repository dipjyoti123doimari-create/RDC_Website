import { cn } from "@/lib/cn";

/** Centered, max-width content wrapper with consistent horizontal padding. */
export function Container({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn("mx-auto w-full px-4 sm:px-6 lg:px-8", className)}
      style={{ maxWidth: "var(--content-max)" }}
    >
      {children}
    </div>
  );
}

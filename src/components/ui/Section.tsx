import { cn } from "@/lib/cn";
import { Container } from "./Container";

/** Vertical section wrapper with consistent block padding and optional surface. */
export function Section({
  children,
  className,
  surface = false,
  bordered = false,
  container = true,
}: {
  children: React.ReactNode;
  className?: string;
  surface?: boolean;
  bordered?: boolean;
  container?: boolean;
}) {
  const content = container ? <Container>{children}</Container> : children;
  return (
    <section
      className={cn(
        "py-16 sm:py-20 lg:py-24",
        surface && "bg-surface",
        bordered && "border-y border-border",
        className,
      )}
    >
      {content}
    </section>
  );
}

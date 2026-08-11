import { cn } from "@/lib/cn";

export function Badge({
  children,
  variant = "neutral",
  className,
}: {
  children: React.ReactNode;
  variant?: "neutral" | "accent" | "dark" | "success";
  className?: string;
}) {
  const variants = {
    neutral: "bg-surface-alt text-primary border border-border",
    accent: "bg-accent/10 text-accent-dark border border-accent/20",
    dark: "bg-primary text-white",
    success: "bg-success/10 text-success border border-success/20",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-sm px-3 py-1 text-xs font-bold uppercase tracking-wider",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

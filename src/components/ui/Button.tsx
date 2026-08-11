import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "outline" | "whatsapp" | "ghost";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded font-heading font-semibold tracking-tight transition-all duration-200 whitespace-nowrap disabled:opacity-50 disabled:pointer-events-none";

const sizes: Record<Size, string> = {
  md: "px-5 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-white shadow-[0_4px_14px_0_rgba(241,89,0,0.35)] hover:bg-accent-dark hover:shadow-[0_6px_20px_rgba(241,89,0,0.28)] hover:-translate-y-0.5",
  secondary: "bg-primary text-white hover:bg-primary-light hover:-translate-y-0.5",
  outline:
    "bg-transparent border border-border text-primary hover:border-primary hover:bg-surface-alt",
  whatsapp: "bg-[#25D366] text-white hover:bg-[#1ebe5a] hover:-translate-y-0.5",
  ghost: "bg-transparent text-primary hover:bg-surface-alt",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  className?: string;
  children: ReactNode;
};

type ButtonAsLinkProps = CommonProps & {
  href: string;
  onClick?: () => void;
};

type ButtonAsButtonProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

export function Button(props: ButtonAsLinkProps | ButtonAsButtonProps) {
  const { variant = "primary", size = "md", icon, iconPosition = "right", className, children } = props;
  const classes = cn(base, sizes[size], variants[variant], className);
  const content = (
    <>
      {icon && iconPosition === "left" && icon}
      {children}
      {icon && iconPosition === "right" && icon}
    </>
  );

  if ("href" in props && props.href) {
    const isExternal = props.href.startsWith("http");
    return (
      <Link
        href={props.href}
        className={classes}
        onClick={props.onClick}
        {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {content}
      </Link>
    );
  }

  const buttonProps = props as ButtonAsButtonProps;
  return (
    <button
      type={buttonProps.type ?? "button"}
      onClick={buttonProps.onClick}
      disabled={buttonProps.disabled}
      className={classes}
      form={buttonProps.form}
    >
      {content}
    </button>
  );
}

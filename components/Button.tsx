import Link from "next/link";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export type ButtonVariant = "primary" | "inverted" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md" | "icon";

const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#345c7d] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f3f3f1] disabled:pointer-events-none disabled:opacity-50";

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-[#191b1c] text-white hover:bg-[#345c7d] hover:text-white",
  inverted: "bg-[#f3f3f1] text-[#191b1c] hover:bg-white hover:text-[#191b1c]",
  secondary:
    "border border-black/15 bg-transparent text-[#191b1c] hover:border-[#191b1c] hover:bg-white hover:text-[#191b1c]",
  ghost: "text-[#5f6870] hover:bg-black/[0.04] hover:text-[#191b1c]",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-3.5 py-1.5 text-sm",
  md: "px-5 py-2.5 text-sm",
  icon: "h-9 w-9 p-0",
};

interface SharedButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

type NativeButtonProps = SharedButtonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof SharedButtonProps> & {
    href?: undefined;
  };

type LinkButtonProps = SharedButtonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof SharedButtonProps> & {
    href: string;
  };

export type ButtonProps = NativeButtonProps | LinkButtonProps;

export default function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = twMerge(
    clsx(baseClasses, variantClasses[variant], sizeClasses[size], className),
  );

  if ("href" in props && props.href !== undefined) {
    const { href, download, target, rel, ...anchorProps } = props;
    const isInternalRoute =
      href.startsWith("/") && !download && target !== "_blank";

    if (isInternalRoute) {
      return (
        <Link href={href} className={classes} {...anchorProps}>
          {children}
        </Link>
      );
    }

    const resolvedRel =
      target === "_blank" && !rel ? "noreferrer" : rel;

    return (
      <a
        href={href}
        download={download}
        target={target}
        rel={resolvedRel}
        className={classes}
        {...anchorProps}
      >
        {children}
      </a>
    );
  }

  const { type = "button", ...buttonProps } = props;

  return (
    <button type={type} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}

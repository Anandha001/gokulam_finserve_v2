import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode, Ref } from "react";

export type ButtonVariant =
  | "primary"
  | "navy"
  | "emerald"
  | "outline-dark"
  | "outline-light"
  | "ghost"
  | "icon";

export type ButtonSize = "sm" | "md" | "lg";

const BASE =
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60";

const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    "bg-[linear-gradient(135deg,#C6922E_0%,#E3B857_100%)] text-navy-deep shadow-[0_12px_28px_-12px_rgba(198,146,46,0.75)] hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-10px_rgba(198,146,46,0.85)] hover:brightness-[1.04] focus-visible:outline-gold",
  navy:
    "bg-navy text-white shadow-[0_12px_26px_-12px_rgba(11,31,58,0.65)] hover:-translate-y-0.5 hover:bg-navy-mid hover:shadow-[0_16px_32px_-12px_rgba(11,31,58,0.75)] focus-visible:outline-navy",
  emerald:
    "bg-emerald text-white shadow-[0_12px_26px_-12px_rgba(5,122,85,0.65)] hover:-translate-y-0.5 hover:bg-emerald-deep hover:shadow-[0_16px_30px_-10px_rgba(4,93,65,0.75)] focus-visible:outline-emerald",
  "outline-dark":
    "border border-gold-bright/55 bg-white/[0.03] text-white hover:-translate-y-0.5 hover:border-gold-bright hover:bg-gold-bright/12 focus-visible:outline-gold-bright",
  "outline-light":
    "border border-hairline bg-white text-navy shadow-[0_1px_2px_rgba(11,31,58,0.04)] hover:-translate-y-0.5 hover:border-gold hover:bg-gold-wash/60 hover:text-navy-deep focus-visible:outline-gold",
  ghost:
    "text-ink hover:bg-navy-wash hover:text-navy focus-visible:outline-gold",
  icon:
    "border border-hairline bg-white text-navy hover:border-gold hover:bg-gold-wash focus-visible:outline-gold",
};

const SIZES: Record<ButtonSize, string> = {
  sm: "px-3.5 py-1.5 text-xs",
  md: "px-6 py-3 text-sm",
  lg: "px-7 py-3.5 text-sm sm:text-base",
};

const ICON_SIZES: Record<ButtonSize, string> = {
  sm: "h-9 w-9 p-0",
  md: "h-10 w-10 p-0",
  lg: "h-11 w-11 p-0",
};

type CommonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
};

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    as?: "button";
    ref?: Ref<HTMLButtonElement>;
  };

type ButtonAsAnchor = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    as: "a";
    href: string;
    ref?: Ref<HTMLAnchorElement>;
  };

export type ButtonProps = ButtonAsButton | ButtonAsAnchor;

/** Polymorphic button/anchor enforcing consistent finance-grade elevation, hover physics, and focus rings. */
export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    fullWidth = false,
    className = "",
    children,
  } = props;

  const sizeClass = variant === "icon" ? ICON_SIZES[size] : SIZES[size];
  const combined = `${BASE} ${VARIANTS[variant]} ${sizeClass} ${fullWidth ? "w-full" : ""} ${className}`.trim();

  if (props.as === "a") {
    const { as: _as, variant: _v, size: _s, fullWidth: _fw, className: _c, children: _ch, ...anchorProps } = props;
    void _as;
    void _v;
    void _s;
    void _fw;
    void _c;
    void _ch;
    return (
      <a {...anchorProps} className={combined}>
        {children}
      </a>
    );
  }

  const { as: _as, variant: _v, size: _s, fullWidth: _fw, className: _c, children: _ch, type = "button", ...buttonProps } = props;
  void _as;
  void _v;
  void _s;
  void _fw;
  void _c;
  void _ch;
  return (
    <button type={type} {...buttonProps} className={combined}>
      {children}
    </button>
  );
}

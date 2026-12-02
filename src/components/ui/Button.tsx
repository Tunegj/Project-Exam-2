import { Loader2 } from "lucide-react";
import type { ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "secondary" | "danger" | "accent" | "outline-light";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  isLoading?: boolean;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-coastal text-white hover:bg-navy focus-visible:outline-coastal",
  secondary: "border border-coastal text-coastal hover:bg-coastal/10 focus-visible:outline-coastal",
  danger: "bg-error text-white hover:bg-error/90 focus-visible:outline-coastal",
  accent: "bg-sand text-navy hover:bg-sand/90 focus-visible:outline-coastal",
  "outline-light": "border border-white text-white hover:bg-white/10 focus-visible:outline-white",
};

/**
 * Button in the Holidaze style.
 * Defaults to type="button" so it never submits a form by accident.
 *
 * @param variant - Visual style. Defaults to "primary".
 * @param isLoading - Disables the button and tells screen readers it is busy.
 */
export default function Button({
  variant = "primary",
  isLoading = false,
  type = "button",
  disabled,
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      className={`inline-flex h-12 items-center justify-center gap-2 rounded-lg px-6 font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60 ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {isLoading && (
        <Loader2 aria-hidden className="size-4 animate-spin motion-reduce:animate-none" />
      )}
      {children}
    </button>
  );
}

import { type ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

const variants = {
  dark: "bg-wine-950 text-gold-500 hover:bg-wine-950/90",
  wine: "bg-wine-800 text-cream-100 hover:bg-wine-800/90",
  gold: "bg-gold-500 text-wine-950 hover:bg-gold-600",
  cream: "bg-cream-100 text-wine-800 hover:bg-cream-200",
} as const;

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof variants;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "dark", ...props }, ref) => (
    <button
      ref={ref}
      className={cn(
        "tap-feedback inline-flex h-14 items-center justify-center gap-2 rounded-full px-6 text-base font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50",
        variants[variant],
        className,
      )}
      {...props}
    />
  ),
);
Button.displayName = "Button";

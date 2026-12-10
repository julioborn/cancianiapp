import { type ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

const variants = {
  dark: "bg-wine-950 text-gold-500 hover:bg-wine-950/90",
  gold: "bg-gold-500 text-wine-950 hover:bg-gold-600",
  cream: "bg-cream-100 text-wine-800 hover:bg-cream-200",
} as const;

const sizes = {
  sm: "size-9",
  md: "size-11",
  lg: "size-14",
} as const;

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ className, variant = "dark", size = "md", ...props }, ref) => (
    <button
      ref={ref}
      className={cn(
        "tap-feedback inline-flex shrink-0 items-center justify-center rounded-full transition-colors disabled:cursor-not-allowed disabled:opacity-50",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    />
  ),
);
IconButton.displayName = "IconButton";

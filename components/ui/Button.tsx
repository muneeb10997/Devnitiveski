import { ButtonHTMLAttributes, forwardRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  asChild?: boolean;
  children?: ReactNode;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", asChild = false, children, ...props }, ref) => {
    const baseClasses = cn(
      "inline-flex items-center justify-center rounded-lg font-semibold transition-all duration-200",
      "focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2",
      "disabled:opacity-50 disabled:cursor-not-allowed",
      {
        "bg-primary-600 text-white hover:bg-primary-700 hover:scale-105 shadow-md hover:shadow-lg":
          variant === "primary",
        "bg-gray-100 text-gray-900 hover:bg-gray-200":
          variant === "secondary",
        "border-2 border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white":
          variant === "outline",
      },
      {
        "px-4 py-2 text-sm": size === "sm",
        "px-6 py-3 text-base": size === "md",
        "px-8 py-4 text-lg": size === "lg",
      },
      className
    );

    if (asChild && children) {
      // Clone the child element and add our classes
      const child = children as any;
      if (child && typeof child === 'object' && 'props' in child) {
        return <child.type {...child.props} className={cn(baseClasses, child.props.className)} />;
      }
    }

    return (
      <button
        className={baseClasses}
        ref={ref}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button };

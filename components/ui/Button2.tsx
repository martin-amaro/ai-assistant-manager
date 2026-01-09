import * as React from "react";
import { cn } from "@/lib/utils";

type ButtonVariant =
  | "primary"
  | "secondary"
  | "danger"
  | "ghost";

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800",

  secondary:
    "bg-gray-200 text-gray-900 hover:bg-gray-300 active:bg-gray-400",

  danger:
    "bg-red-600 text-white hover:bg-red-700 active:bg-red-800",

  ghost:
    "bg-transparent text-gray-700 hover:bg-gray-100 active:bg-gray-200",
};

export const Button = React.forwardRef<
  HTMLButtonElement,
  ButtonProps
>((props, ref) => {
  const {
    className,
    variant = "primary",
    children,
    ...rest
  } = props;

  return (
    <button
      ref={ref}
      className={cn(
        "inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
        variantClasses[variant],
        className
      )}
      {...rest}
    >
      {children}
    </button>
  );
});

Button.displayName = "Button";

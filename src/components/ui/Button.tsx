import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Icon, type IconName } from "@/icons/Icon";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "tertiary"
  | "destructive"
  | "icon";

export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children?: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  leadingIcon?: IconName;
  trailingIcon?: IconName;
  icon?: IconName;
  loading?: boolean;
}

/**
 * Wayfinder Button — wraps `.wf-btn` CSS classes.
 * Variants: primary | secondary | tertiary | destructive | icon
 * Sizes: sm (40px) | md (48px) | lg (56px)
 */
export function Button({
  children,
  variant = "primary",
  size = "md",
  leadingIcon,
  trailingIcon,
  icon,
  loading = false,
  disabled = false,
  type = "button",
  className = "",
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading;
  const iconSize = size === "sm" ? 16 : 20;

  const classes = [
    "wf-btn",
    `wf-btn--${variant}`,
    `wf-btn--${size}`,
    loading ? "wf-btn--loading" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (variant === "icon") {
    return (
      <button
        type={type}
        disabled={isDisabled}
        aria-busy={loading || undefined}
        className={classes}
        {...props}
      >
        {loading ? (
          <Icon name="loader" size={iconSize} spin />
        ) : (
          icon && <Icon name={icon} size={iconSize} />
        )}
      </button>
    );
  }

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={classes}
      {...props}
    >
      <span
        className={`inline-flex items-center justify-center gap-2 ${
          loading ? "wf-btn__label--hidden" : ""
        }`.trim()}
      >
        {leadingIcon && <Icon name={leadingIcon} size={iconSize} />}
        <span>{children}</span>
        {trailingIcon && <Icon name={trailingIcon} size={iconSize} />}
      </span>
      {loading && (
        <span className="wf-btn__spinner" aria-hidden="true">
          <Icon name="loader" size={iconSize} spin />
        </span>
      )}
    </button>
  );
}

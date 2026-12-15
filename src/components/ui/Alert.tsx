"use client";

import { useState } from "react";
import { Icon, type IconName } from "@/icons/Icon";

export type AlertType = "success" | "error" | "warning" | "info";
export type AlertForm = "banner" | "toast";

export interface AlertProps {
  type?: AlertType;
  form?: AlertForm;
  title?: string;
  message?: string;
  actionLabel?: string;
  actionHref?: string;
  dismissible?: boolean;
  onClose?: () => void;
}

const ALERT_ICON: Record<AlertType, IconName> = {
  success: "check",
  error: "error",
  warning: "warning",
  info: "info",
};

/**
 * Wayfinder Alert — Banner (full width) or Toast (max 400px, shadow/3).
 * Text is always ink/900 on tinted background with 1px status border.
 */
export function Alert({
  type = "info",
  form = "banner",
  title,
  message,
  actionLabel,
  actionHref,
  dismissible = false,
  onClose,
}: AlertProps) {
  const [closed, setClosed] = useState(false);

  if (closed) return null;

  function handleClose() {
    setClosed(true);
    if (onClose) onClose();
  }

  return (
    <div
      role={type === "error" ? "alert" : "status"}
      className={`wf-alert wf-alert--${type} wf-alert--${form}`}
    >
      <span className="wf-alert__icon">
        <Icon name={ALERT_ICON[type]} size={20} />
      </span>
      <div className="wf-alert__body">
        {title && <p className="t-body-bold">{title}</p>}
        {message && <p className="t-body">{message}</p>}
        {actionLabel && actionHref && (
          <a href={actionHref} className="wf-alert__action wf-focus">
            {actionLabel}
          </a>
        )}
      </div>
      {dismissible && (
        <button
          type="button"
          className="wf-alert__close"
          aria-label="Close alert"
          onClick={handleClose}
        >
          <Icon name="close" size={20} />
        </button>
      )}
    </div>
  );
}

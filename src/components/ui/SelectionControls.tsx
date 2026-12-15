import { useId, type InputHTMLAttributes, type ReactNode } from "react";
import { Icon } from "@/icons/Icon";

export interface ChoiceControlProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
}

interface InternalChoiceProps extends ChoiceControlProps {
  type: "checkbox" | "radio";
  visual: ReactNode;
}

/**
 * Shared 48px touch-target choice wrapper for Checkbox, Radio, and Switch.
 */
function ChoiceField({
  id: idProp,
  type,
  role,
  label,
  disabled = false,
  visual,
  ...props
}: InternalChoiceProps) {
  const generatedId = useId();
  const id = idProp || generatedId;

  return (
    <label
      htmlFor={id}
      className={`wf-choice-label ${
        disabled ? "wf-choice-label--disabled" : ""
      }`.trim()}
    >
      <input
        id={id}
        type={type}
        role={role}
        disabled={disabled}
        className="wf-choice-input"
        {...props}
      />
      {visual}
      <span>{label}</span>
    </label>
  );
}

/**
 * Checkbox (24px box, ink/900 fill + yellow/400 check when checked).
 */
export function Checkbox({
  label,
  disabled = false,
  ...props
}: ChoiceControlProps) {
  return (
    <ChoiceField
      type="checkbox"
      label={label}
      disabled={disabled}
      visual={
        <span
          className="wf-choice-box wf-choice-box--checkbox"
          aria-hidden="true"
        >
          <Icon name="check" size={16} />
        </span>
      }
      {...props}
    />
  );
}

/**
 * Radio button (24px circle, ink/900 fill + yellow/400 dot when checked).
 */
export function Radio({
  label,
  disabled = false,
  ...props
}: ChoiceControlProps) {
  return (
    <ChoiceField
      type="radio"
      label={label}
      disabled={disabled}
      visual={
        <span className="wf-choice-box wf-choice-box--radio" aria-hidden="true">
          <span className="wf-radio-dot" />
        </span>
      }
      {...props}
    />
  );
}

/**
 * Toggle switch (ink/900 track + yellow/400 knob when checked).
 */
export function Switch({
  label,
  disabled = false,
  ...props
}: ChoiceControlProps) {
  return (
    <ChoiceField
      type="checkbox"
      role="switch"
      label={label}
      disabled={disabled}
      visual={
        <span className="wf-switch-track" aria-hidden="true">
          <span className="wf-switch-knob" />
        </span>
      }
      {...props}
    />
  );
}

import {
  useId,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";
import { Icon, type IconName } from "@/icons/Icon";

interface FieldShellRenderArgs {
  helperId?: string;
  errorId?: string;
}

interface FieldShellProps {
  id: string;
  label?: string;
  required?: boolean;
  helper?: string;
  error?: string;
  children: (args: FieldShellRenderArgs) => ReactNode;
}

/**
 * Shared field shell: label (+ optional *), control slot, helper text, and full-sentence error.
 */
function FieldShell({
  id,
  label,
  required,
  helper,
  error,
  children,
}: FieldShellProps) {
  const helperId = helper ? `${id}-helper` : undefined;
  const errorId = error ? `${id}-error` : undefined;

  return (
    <div className="wf-field">
      {label && (
        <label htmlFor={id} className="wf-field__label">
          <span>{label}</span>
          {required && (
            <span className="wf-field__required" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}
      {children({ helperId, errorId })}
      {error ? (
        <p id={errorId} className="wf-field__error" role="alert">
          <Icon name="error" size={16} className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : helper ? (
        <p id={helperId} className="wf-field__helper">
          {helper}
        </p>
      ) : null}
    </div>
  );
}

export interface CommonFieldProps {
  label?: string;
  helper?: string;
  error?: string;
}

export interface InputProps
  extends CommonFieldProps,
    InputHTMLAttributes<HTMLInputElement> {
  leadingIcon?: IconName;
}

/**
 * Standard text input (also supports email, password, etc.).
 */
export function Input({
  id: idProp,
  label,
  required,
  helper,
  error,
  leadingIcon,
  className = "",
  ...props
}: InputProps) {
  const generatedId = useId();
  const id = idProp || generatedId;

  return (
    <FieldShell
      id={id}
      label={label}
      required={required}
      helper={helper}
      error={error}
    >
      {({ helperId, errorId }) => (
        <div className="wf-control-wrap">
          {leadingIcon && (
            <span className="wf-control-icon">
              <Icon name={leadingIcon} size={20} />
            </span>
          )}
          <input
            id={id}
            required={required}
            aria-invalid={error ? "true" : undefined}
            aria-describedby={error ? errorId : helperId}
            className={`wf-control ${
              leadingIcon ? "wf-control--with-icon" : ""
            } ${className}`.trim()}
            {...props}
          />
        </div>
      )}
    </FieldShell>
  );
}

/**
 * Search input with magnifying glass icon.
 */
export function SearchField(props: Omit<InputProps, "type" | "leadingIcon">) {
  return <Input type="search" leadingIcon="search" {...props} />;
}

/**
 * Date input with calendar icon.
 */
export function DateField(props: Omit<InputProps, "type" | "leadingIcon">) {
  return <Input type="date" leadingIcon="calendar" {...props} />;
}

export interface PhoneFieldProps
  extends CommonFieldProps,
    Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  countryCode?: string;
}

/**
 * Phone input with +1 Canada/USA prefix.
 */
export function PhoneField({
  id: idProp,
  label,
  required,
  helper,
  error,
  countryCode = "+1",
  className = "",
  ...props
}: PhoneFieldProps) {
  const generatedId = useId();
  const id = idProp || generatedId;

  return (
    <FieldShell
      id={id}
      label={label}
      required={required}
      helper={helper}
      error={error}
    >
      {({ helperId, errorId }) => (
        <div className="wf-control-wrap">
          <span className="wf-control-prefix" aria-hidden="true">
            {countryCode}
          </span>
          <input
            id={id}
            type="tel"
            required={required}
            aria-invalid={error ? "true" : undefined}
            aria-describedby={error ? errorId : helperId}
            className={`wf-control wf-control--with-prefix ${className}`.trim()}
            {...props}
          />
        </div>
      )}
    </FieldShell>
  );
}

export interface SelectProps
  extends CommonFieldProps,
    SelectHTMLAttributes<HTMLSelectElement> {
  children: ReactNode;
}

/**
 * Native select dropdown styled with `.wf-control`.
 */
export function Select({
  id: idProp,
  label,
  required,
  helper,
  error,
  children,
  className = "",
  ...props
}: SelectProps) {
  const generatedId = useId();
  const id = idProp || generatedId;

  return (
    <FieldShell
      id={id}
      label={label}
      required={required}
      helper={helper}
      error={error}
    >
      {({ helperId, errorId }) => (
        <select
          id={id}
          required={required}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={error ? errorId : helperId}
          className={`wf-control ${className}`.trim()}
          {...props}
        >
          {children}
        </select>
      )}
    </FieldShell>
  );
}

export interface TextareaProps
  extends CommonFieldProps,
    TextareaHTMLAttributes<HTMLTextAreaElement> {}

/**
 * Multi-line textarea styled with `.wf-control`.
 */
export function Textarea({
  id: idProp,
  label,
  required,
  helper,
  error,
  className = "",
  ...props
}: TextareaProps) {
  const generatedId = useId();
  const id = idProp || generatedId;

  return (
    <FieldShell
      id={id}
      label={label}
      required={required}
      helper={helper}
      error={error}
    >
      {({ helperId, errorId }) => (
        <textarea
          id={id}
          required={required}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={error ? errorId : helperId}
          className={`wf-control wf-control--textarea ${className}`.trim()}
          {...props}
        />
      )}
    </FieldShell>
  );
}

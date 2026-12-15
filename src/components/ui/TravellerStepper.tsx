"use client";

import { useState } from "react";
import { Button } from "./Button";

export interface TravellerStepperProps {
  label?: string;
  defaultValue?: number;
  value?: number;
  min?: number;
  max?: number;
  onChange?: (value: number) => void;
}

/**
 * Traveller stepper — two 48px icon buttons + centered count with aria-live="polite".
 */
export function TravellerStepper({
  label = "Travellers",
  defaultValue = 2,
  value: controlledValue,
  min = 1,
  max = 12,
  onChange,
}: TravellerStepperProps) {
  const [internalValue, setInternalValue] = useState<number>(defaultValue);
  const value = controlledValue !== undefined ? controlledValue : internalValue;

  function update(nextValue: number) {
    const clamped = Math.max(min, Math.min(max, nextValue));
    if (controlledValue === undefined) {
      setInternalValue(clamped);
    }
    if (onChange) {
      onChange(clamped);
    }
  }

  return (
    <div className="flex items-center justify-between gap-4">
      {label && <span className="t-small-bold text-[var(--text-primary)]">{label}</span>}
      <div className="wf-stepper">
        <Button
          variant="icon"
          size="md"
          icon="minus"
          aria-label={`Decrease ${label}`}
          disabled={value <= min}
          onClick={() => update(value - 1)}
        />
        <span className="wf-stepper__value" aria-live="polite">
          {value}
        </span>
        <Button
          variant="icon"
          size="md"
          icon="plus"
          aria-label={`Increase ${label}`}
          disabled={value >= max}
          onClick={() => update(value + 1)}
        />
      </div>
    </div>
  );
}

'use client';

import { useFormContext } from "react-hook-form";
import { MultiStepForm } from "@/interfaces";

interface Props {
  name: keyof MultiStepForm;
  label: string;
  required?: string;
  minDateTomorrow?: boolean;
  minDate?: string;
  maxDate?: string;
}

export const FormFieldDate = ({ name, label, required, minDateTomorrow = false, minDate, maxDate }: Props) => {
  const { register, formState: { errors } } = useFormContext<MultiStepForm>();

  const error = errors[name as keyof MultiStepForm]?.message as string | undefined;

  const getMinDate = () => {
    if (minDate) return minDate;
    if (minDateTomorrow) {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      return tomorrow.toISOString().split('T')[0];
    }

    return undefined;
  };

  const calculatedMinDate = getMinDate();

  return (
    <label htmlFor={name} className="w-full flex flex-col gap-2">
      <span className="text-gray-300">{label}</span>
      <input
        type="date"
        id={name}
        min={calculatedMinDate}
        max={maxDate}
        {...register(name as keyof MultiStepForm, {
          required,
          validate: minDateTomorrow || minDate ? (value) => {
            const dateValue = value as string;
            if (!dateValue) return true;

            const selectedDate = new Date(dateValue + 'T00:00:00');
            const minDateObj = calculatedMinDate ? new Date(calculatedMinDate + 'T00:00:00') : null;

            if (minDateObj && selectedDate < minDateObj) {
              return minDateTomorrow ? 'Debe ser una fecha mayor a hoy' : `Debe ser una fecha mayor a ${minDate}`;
            }

            return true;

          } : undefined,
        })}
        className={`input-field ${error ? "input-field-error" : ""}`}
      />
      {error && (
        <span className="text-red-500 text-sm mt-1">
          {error}
        </span>
      )}
    </label>
  );
};
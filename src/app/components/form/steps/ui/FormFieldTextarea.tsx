'use client';

import { useFormContext } from "react-hook-form";
import { MultiStepForm } from "@/interfaces";

interface Props {
  name: keyof MultiStepForm;
  label: string;
  required?: string;
  placeholder?: string;
}

export const FormFieldTextarea = ({ name, label, required, placeholder }: Props) => {
  const { register, formState: { errors } } = useFormContext<MultiStepForm>();

  const error = errors[name as keyof MultiStepForm]?.message as string | undefined;

  return (
    <label htmlFor={name} className="w-full flex flex-col gap-2">
      <span className="text-gray-300">{label}</span>
      <textarea
        id={name}
        placeholder={`Ejm: ${placeholder}`}
        {...register(name as keyof MultiStepForm, {
          required,
        })}
        className={`input-field ${error ? "input-field-error" : ""}`}
      ></textarea>
      {error && (
        <span className="text-red-500 text-sm mt-1">
          {error}
        </span>
      )}
    </label>
  );
};
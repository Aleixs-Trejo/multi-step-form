'use client';

import { useFormContext } from "react-hook-form";
import { MultiStepForm } from "@/interfaces";

interface Option {
  value: string;
  label: string;
}

interface Props {
  name: keyof MultiStepForm;
  label: string;
  required?: string;
  options?: Option[];
}

export const FormFieldRadio = ({ name, label, required, options }: Props) => {
  const { register, formState: { errors } } = useFormContext<MultiStepForm>();

  const error = errors[name as keyof MultiStepForm]?.message as string | undefined;

  return (
    <label htmlFor={name} className="w-full flex flex-col gap-2">
      <span className="text-gray-300">{label}</span>
      <div className="flex flex-col gap-2">
        {options?.map(option => {
          const id = `${name}-${option.value}`;
          return (
            <label key={option.value} htmlFor={id} className="flex items-center gap-2">
              <input
                type="radio"
                id={id}
                {...register(name as keyof MultiStepForm, { required })}
                value={option.value}
              />
              <span className="text-gray-300">{option.label}</span>
            </label>
          );
        })}
      </div>
      {error && (
        <span className="text-red-500 text-sm mt-1">
          {error}
        </span>
      )}
    </label>
  );
};
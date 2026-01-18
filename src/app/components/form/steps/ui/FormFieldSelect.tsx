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
  defaultValue?: Option["value"] ;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
}

export const FormFieldSelect = ({ name, label, required, options, defaultValue }: Props) => {
  const { register, formState: { errors } } = useFormContext<MultiStepForm>();

  const error = errors[name as keyof MultiStepForm]?.message as string | undefined;

  return (
    <label htmlFor={name} className="w-full flex flex-col gap-2">
      <span className="text-gray-300">{label}</span>
      <select id={name} className="input-field" {...register(name as keyof MultiStepForm, { required })} defaultValue={defaultValue}>
        {options?.map(option => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>
      {error && (
        <span className="text-red-500 text-sm mt-1">
          {error}
        </span>
      )}
    </label>
  );
};
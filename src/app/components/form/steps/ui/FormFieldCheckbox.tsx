'use client';

import { useFormContext } from "react-hook-form";
import { MultiStepForm } from "@/interfaces";

type BooleanFieldNames = {
  [K in keyof MultiStepForm]: MultiStepForm[K] extends boolean ? K : never;
}[keyof MultiStepForm];

interface Props {
  name: BooleanFieldNames;
  label: string;
}

export const FormFieldCheckbox = ({ name, label }: Props) => {
  const { register } = useFormContext<MultiStepForm>();

  return (
    <div className="w-full flex gap-2 items-center">
      <input
        type="checkbox"
        id={name}
        {...register(name as keyof MultiStepForm)}
        className="w-max"
      />
      <label htmlFor={name} className="text-gray-300">{label}</label>
    </div>
  );
};
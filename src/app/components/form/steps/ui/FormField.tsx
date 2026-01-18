'use client';

import { useFormContext } from "react-hook-form";
import { MultiStepForm } from "@/interfaces";

type FieldType = "text" | "textarea" | "select" | "radio" | "checkbox" | "date";

interface Option {
  value: string;
  label: string;
}

interface Props {
  name: keyof MultiStepForm;
  label: string;
  type: FieldType;
  required: string;
  options?: Option[];
  defaultValue?: string ;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
}

export const FormField = ({ name, label, type, required, options, defaultValue, inputMode }: Props) => {
  const { register, formState: { errors } } = useFormContext<MultiStepForm>();

  const error = errors[name as keyof MultiStepForm]?.message as string | undefined;

  return (
    <label htmlFor={name} className="w-full flex flex-col gap-2">
      <span className="text-gray-300">{label}</span>
      {type === "textarea" && (
        <textarea
          id={name}
          {...register(name, {
            required,
          })}
          className={`input-field ${error ? "input-field-error" : ""}`}
        ></textarea>
      )}
      {type === "text" && (
        <input
          type="text"
          id={name}
          inputMode={inputMode}
          {...register(name, {
            required,
          })}
          className={`input-field ${error ? "input-field-error" : ""}`}
        />
      )}
      {type === "select" && (
        <select id={name} className="input-field" {...register(name, { required })} defaultValue={defaultValue}>
          {options?.map(option => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
      )}
      {type === "radio" && (
        <div className="flex flex-col gap-2">
          {options?.map((option) => {
            const id = `${name}-${option.value}`;
            return (
              <label key={option.value} htmlFor={id} className="flex items-center gap-2">
                <input
                  type="radio"
                  id={id}
                  {...register(name, { required })}
                  value={option.value}
                />
                <span className="text-gray-300">{option.label}</span>
              </label>
            );
          })}
        </div>
      )}
      {type === "checkbox" && (
        <div className="flex flex-col gap-2">
          {options?.map(option => {
            const id = `${name}-${option.value}`;
            return (
              <label key={option.value} htmlFor={id} className="flex items-center gap-2">
                <input
                  id={id}
                  value={option.value}
                  type="checkbox"
                  {...register(name, { required })}
                />
                <span className="text-gray-300">{option.label}</span>
              </label>
            );
          })}
        </div>
      )}
      {type === "date" && (
        <input
          type="date"
          {...register(name, {
            required,
          })}
          className={`input-field ${error ? "input-field-error" : ""}`}
        />
      )}
      {error && (
        <span className="text-red-500 text-sm mt-1">
          {error}
        </span>
      )}
    </label>
  );
};
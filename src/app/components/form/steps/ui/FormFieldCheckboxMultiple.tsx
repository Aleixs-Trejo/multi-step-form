"use client";

// Esta wea tiene errores porque está esperando que en mi sucia interface haya algún valor que sea un array de string
// y como no hay ninguno, no sabe qué hacer y se rompe la wea, igual no lo uso en ningún lado XD

/* import { useFormContext } from "react-hook-form";
import { MultiStepForm } from "@/interfaces";

interface Option {
  value: string;
  label: string;
}

type ArrayFieldNames = {
  [K in keyof MultiStepForm]: MultiStepForm[K] extends string[] ? K : never;
}[keyof MultiStepForm];

interface Props {
  name: ArrayFieldNames;
  label: string;
  options?: Option[];
  minRequired?: number;
}

export const FormFieldCheckboxMultiple = ({
  name,
  label,
  options,
  minRequired,
}: Props) => {
  const {
    register,
    formState: { errors },
  } = useFormContext<MultiStepForm>();

  const error = errors[name as keyof MultiStepForm]?.message as string | undefined;

  return (
    <div className="w-full flex flex-col gap-2">
      <span className="text-gray-300">{label}</span>
      <div className="flex flex-col gap-2">
        {options?.map(option => {
          const id = `${name}-${option.value}`;
          return (
            <label
              key={option.value}
              htmlFor={id}
              className="flex items-center gap-2"
            >
              <input
                id={id}
                value={option.value}
                type="checkbox"
                {...register(name as keyof MultiStepForm, {
                  validate: minRequired
                    ? (value) => {
                        const arrayValue = value as string[];
                        return (
                          (arrayValue?.length ?? 0) >= minRequired ||
                          `Selecciona al menos ${minRequired} opción(es)`
                        );
                      }
                    : undefined,
                })}
              />
              <span className="text-gray-300">{option.label}</span>
            </label>
          );
        })}
      </div>
      {error && <span className="text-red-500 text-sm mt-1">{error}</span>}
    </div>
  );
};
 */
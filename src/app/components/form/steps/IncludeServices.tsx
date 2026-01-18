'use client';

import { FormFieldsStepsContainer } from "../form-fields-steps/FormFieldsStepsContainer";
import { FormFieldCheckbox } from "./ui/FormFieldCheckbox";

export const IncludeServices = () => {
  return (
    <FormFieldsStepsContainer title="¿incluye servicios de alquiler?">
      <div className="w-full flex flex-col gap-4">
        <div className="flex w-full">
          <FormFieldCheckbox
            name="includeServices"
            label="Sí, incluye servicios de alquiler"
          />
        </div>
      </div>
    </FormFieldsStepsContainer>
  );
};
'use client';

import { FormFieldsStepsContainer } from "../form-fields-steps/FormFieldsStepsContainer";
import { FormFieldText } from "./ui/FormFieldText";

export const Duration = () => {
  return (
    <FormFieldsStepsContainer title="Completa la información">
      <div className="w-full flex flex-col gap-4">
        <div className="flex w-full">
          <FormFieldText
            name="duration"
            label="Duración del arrendamiento"
            required="Debe ingresar una duración"
            placeholder="1 año y medio"
          />
        </div>
      </div>
    </FormFieldsStepsContainer>
  );
};
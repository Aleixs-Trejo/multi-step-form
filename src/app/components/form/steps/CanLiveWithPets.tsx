'use client';

import { FormFieldsStepsContainer } from "../form-fields-steps/FormFieldsStepsContainer";
import { FormFieldCheckbox } from "./ui/FormFieldCheckbox";

export const CanLiveWithPets = () => {
  return (
    <FormFieldsStepsContainer title="¿Vivir con mascotas?">
      <div className="w-full flex flex-col gap-4">
        <div className="flex w-full">
          <FormFieldCheckbox
            name="canLiveWithPets"
            label="Sí, puede vivir con mascotas"
          />
        </div>
      </div>
    </FormFieldsStepsContainer>
  );
};
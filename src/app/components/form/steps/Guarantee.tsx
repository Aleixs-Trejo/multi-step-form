'use client';

import { FormFieldsStepsContainer } from "../form-fields-steps/FormFieldsStepsContainer";
import { FormFieldCheckbox } from "./ui/FormFieldCheckbox";

export const Guarantee = () => {
  return (
    <FormFieldsStepsContainer title="¿Hay pago de garantía?">
      <div className="w-full flex flex-col gap-4">
        <div className="flex w-full">
          <FormFieldCheckbox
            name="guarantee"
            label="Sí, hay pago de una garantía"
          />
        </div>
      </div>
    </FormFieldsStepsContainer>
  );
};
'use client';

import { FormFieldsStepsContainer } from "../form-fields-steps/FormFieldsStepsContainer";
import { FormFieldCheckbox } from "./ui/FormFieldCheckbox";

export const Guarantors = () => {
  return (
    <FormFieldsStepsContainer title="Completa la información">
      <div className="w-full flex flex-col gap-4">
        <div className="flex w-full">
          <FormFieldCheckbox
            name="guarantors"
            label="¿Tiene garantes que lo avalen y paguen por usted el arrendamiento en el futuro?"
          />
        </div>
      </div>
    </FormFieldsStepsContainer>
  );
};
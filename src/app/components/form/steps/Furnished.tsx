'use client';

import { FormFieldsStepsContainer } from "../form-fields-steps/FormFieldsStepsContainer";
import { FormFieldCheckbox } from "./ui/FormFieldCheckbox";

export const Furnished = () => {

  return (
    <FormFieldsStepsContainer title="Completa la información">
      <div className="w-full flex">
        <FormFieldCheckbox name="furnished" label="¿Vivienda amueblada?" />
      </div>
    </FormFieldsStepsContainer>
  );
};
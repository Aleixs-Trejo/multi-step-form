'use client';

import { FormFieldsStepsContainer } from "../form-fields-steps/FormFieldsStepsContainer";
import { FormFieldText } from "./ui/FormFieldText";

export const Amount = () => {
  return (
    <FormFieldsStepsContainer title="Completa la información">
      <div className="w-full flex flex-col gap-4">
        <div className="flex w-full">
          <FormFieldText
            name="amount"
            label="Monto del arrendamiento"
            required="Debe ingresar una cantidad"
            placeholder="1200"
          />
        </div>
      </div>
    </FormFieldsStepsContainer>
  );
};
'use client';

import { FormFieldsStepsContainer } from "../form-fields-steps/FormFieldsStepsContainer";
import { FormFieldText } from "./ui/FormFieldText";

export const Meters = () => {

  return (
    <FormFieldsStepsContainer title="Completa la información">
      <div className="w-full flex flex-col gap-4">
        <div className="flex w-full">
          <FormFieldText
            name="meters"
            label="Metros cuadrados"
            required="Debe ingresar una cantidad"
            placeholder="1200"
            inputMode="decimal"
          />
        </div>
      </div>
    </FormFieldsStepsContainer>
  );
};
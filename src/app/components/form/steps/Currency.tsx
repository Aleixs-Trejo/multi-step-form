'use client';

import { FormFieldsStepsContainer } from "../form-fields-steps/FormFieldsStepsContainer";
import { FormFieldSelect } from "./ui/FormFieldSelect";

export const Currency = () => {
  return (
    <FormFieldsStepsContainer title="Completa la información">
      <div className="w-full flex flex-col gap-4">
        <div className="flex w-full">
          <FormFieldSelect
            name="currency"
            label="Tipo de moneda"
            required="Debe seleccionar una moneda"
            options={[
              { value: "PEN", label: "Soles" },
              { value: "EUR", label: "Euros" },
              { value: "USD", label: "Dólares Americanos" },
            ]}
          />
        </div>
      </div>
    </FormFieldsStepsContainer>
  );
};
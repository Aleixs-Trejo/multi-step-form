'use client';

import { FormFieldsStepsContainer } from "../form-fields-steps/FormFieldsStepsContainer";
import { FormFieldText } from "./ui/FormFieldText";

export const BankName = () => {
  return (
    <FormFieldsStepsContainer title="Completa la información">
      <div className="w-full flex flex-col gap-4">
        <div className="flex w-full">
          <FormFieldText
            name="bankName"
            label="Nombre del banco"
            required="Ingrese el nombre del banco"
            placeholder="Banco ABC"
          />
        </div>
      </div>
    </FormFieldsStepsContainer>
  );
};
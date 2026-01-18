'use client';

import { FormFieldsStepsContainer } from "../form-fields-steps/FormFieldsStepsContainer";
import { FormFieldText } from "./ui/FormFieldText";

export const BankAccount = () => {

  return (
    <FormFieldsStepsContainer title="Completa la información">
      <div className="w-full flex flex-col gap-4">
        <div className="flex w-full">
          <FormFieldText
            name="bankAccount"
            label="Número de cuenta bancaria"
            required="Ingrese la cuenta bancaria"
            placeholder="1234567890"
          />
        </div>
      </div>
    </FormFieldsStepsContainer>
  );
};
'use client';

import { FormFieldsStepsContainer } from "../form-fields-steps/FormFieldsStepsContainer";
import { FormFieldText } from "./ui/FormFieldText";

export const BankHolder = () => {

  return (
    <FormFieldsStepsContainer title="Completa la información">
      <div className="w-full flex flex-col gap-4">
        <div className="flex w-full">
          <FormFieldText
            name="bankHolder"
            label="Titular de la cuenta bancaria"
            required="Ingrese el nombre del titular de la cuenta de banco"
            placeholder="Julio Iglesias"
          />
        </div>
      </div>
    </FormFieldsStepsContainer>
  );
};
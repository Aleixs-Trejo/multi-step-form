'use client';

import { FormFieldsStepsContainer } from "../form-fields-steps/FormFieldsStepsContainer";
import { FormFieldTextarea } from "./ui/FormFieldTextarea";

export const OtherPayment = () => {
  return (
    <FormFieldsStepsContainer title="Completa la información">
      <div className="w-full flex flex-col gap-4">
        <div className="flex w-full">
          <FormFieldTextarea
            name="otherPayment"
            label="Ingresar otra forma de pago"
            required="Debe ingresar la información de pago"
            placeholder="Pago con servicios de gasfitería, etc"
          />
        </div>
      </div>
    </FormFieldsStepsContainer>
  );
};
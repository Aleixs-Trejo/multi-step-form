"use client";

import { FormFieldsStepsContainer } from "../form-fields-steps/FormFieldsStepsContainer";
import { FormFieldText } from "./ui/FormFieldText";

export const FullNameCustomer = () => {
  return (
    <FormFieldsStepsContainer title="Completa la información">
      <div className="w-full flex flex-col gap-4">
        <div className="flex w-full">
          <FormFieldText
            name="fullNameCustomer"
            label="Nombres completos del arrendatario"
            required="Debe ingresar un nombre"
            placeholder="Juanito Alcachofa"
          />
        </div>
      </div>
    </FormFieldsStepsContainer>
  );
};

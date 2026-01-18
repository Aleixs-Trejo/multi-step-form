'use client';

import { FormFieldsStepsContainer } from "../form-fields-steps/FormFieldsStepsContainer";
import { FormFieldText } from "./ui/FormFieldText";

export const FullNameTenant = () => {
  return (
    <FormFieldsStepsContainer title="Completa la información">
      <div className="w-full flex flex-col gap-4">
        <div className="flex w-full">
          <FormFieldText
            name="fullNameTenant"
            label="Nombres completos del arrendador"
            required="Debe ingresar un nombre"
            placeholder="Juanito Alcachofa"
          />
        </div>
      </div>
    </FormFieldsStepsContainer>
  );
};
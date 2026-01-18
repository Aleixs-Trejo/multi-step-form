'use client';

import { FormFieldsStepsContainer } from "../form-fields-steps/FormFieldsStepsContainer";
import { FormFieldTextarea } from "./ui/FormFieldTextarea";

export const ReferenceHouse = () => {
  return (
    <FormFieldsStepsContainer title="Completa la información">
      <div className="w-full flex flex-col gap-4">
        <div className="flex w-full">
          <FormFieldTextarea
            name="referenceHouse"
            label="Referencia de la vivienda"
            required="Debe ingresar una referencia"
            placeholder="Cerca a la estación de autobuses"
          />
        </div>
      </div>
    </FormFieldsStepsContainer>
  );
};
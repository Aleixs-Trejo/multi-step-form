"use client";

import { FormFieldsStepsContainer } from "../form-fields-steps/FormFieldsStepsContainer";
import { FormFieldTextarea } from "./ui/FormFieldTextarea";

export const DescriptionHouse = () => {
  return (
    <FormFieldsStepsContainer title="Completa la información">
      <div className="w-full flex flex-col gap-4">
        <div className="flex w-full">
          <FormFieldTextarea
            name="descriptionHouse"
            label="Descripción de la vivienda"
            required="Debe ingresar una descripción"
            placeholder="Vivienda amplia..."
          />
        </div>
      </div>
    </FormFieldsStepsContainer>
  );
};

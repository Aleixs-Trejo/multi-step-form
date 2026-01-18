'use client';

import { FormFieldsStepsContainer } from "../form-fields-steps/FormFieldsStepsContainer";
import { FormFieldTextarea } from "./ui/FormFieldTextarea";

export const GuarantorInfo = () => {
  return (
    <FormFieldsStepsContainer title="Información de sus garantes">
      <div className="w-full flex flex-col gap-4">
        <div className="flex w-full">
          <FormFieldTextarea
            name="guarantorInfo"
            label="Agregue información de sus garantes de confianza"
            placeholder="Nombre, dirección, teléfono"
          />
        </div>
      </div>
    </FormFieldsStepsContainer>
  );
};
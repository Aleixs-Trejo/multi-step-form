'use client';

import { FormFieldsStepsContainer } from "../form-fields-steps/FormFieldsStepsContainer";
import { FormFieldTextarea } from "./ui/FormFieldTextarea";

export const LocationSignature = () => {
  return (
    <FormFieldsStepsContainer title="Lugar de la firma del contrato">
      <div className="w-full flex flex-col gap-4">
        <div className="flex w-full">
          <FormFieldTextarea
            name="locationSignature"
            label="Información del lugar de la firma del contrato"
            placeholder="Notaría Gutierrez 3er piso, Juzgado de la Sala 123, etc."
          />
        </div>
      </div>
    </FormFieldsStepsContainer>
  );
};
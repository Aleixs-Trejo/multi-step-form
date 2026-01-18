'use client';

import { FormFieldsStepsContainer } from "../form-fields-steps/FormFieldsStepsContainer";
import { FormFieldDate } from "./ui/FormFieldDate";

export const DateSignature = () => {
  return (
    <FormFieldsStepsContainer title="Fecha de la firma del contrato">
      <div className="w-full flex flex-col gap-4">
        <div className="flex w-full">
          <FormFieldDate
            name="dateSignature"
            label="Fecha de la firma del contrato"
            minDateTomorrow
          />
        </div>
      </div>
    </FormFieldsStepsContainer>
  );
};
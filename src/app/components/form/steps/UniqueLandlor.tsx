'use client';

import { FormFieldsStepsContainer } from "../form-fields-steps/FormFieldsStepsContainer";
import { FormFieldSelect } from "./ui/FormFieldSelect";

export const UniqueLandlor = () => {
  return (
    <FormFieldsStepsContainer title="¿Qué tipo de propietario?">
      <div className="w-full flex flex-col gap-4">
        <div className="flex w-full">
          <FormFieldSelect
            name="uniqueLandlor"
            label="Tipo de propietario?"
            options={[
              { value: 'natural', label: 'Natural' },
              { value: 'juridical', label: 'Juridico' },
            ]}
            defaultValue="natural"
          />
        </div>
      </div>
    </FormFieldsStepsContainer>
  );
};
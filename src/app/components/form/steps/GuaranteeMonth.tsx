'use client';

import { FormFieldsStepsContainer } from "../form-fields-steps/FormFieldsStepsContainer";
import { FormFieldSelect } from "./ui/FormFieldSelect";

export const GuaranteeMonth = () => {
  return (
    <FormFieldsStepsContainer title="Elija los meses">
      <div className="w-full flex flex-col gap-4">
        <div className="flex w-full">
          <FormFieldSelect
            name="guaranteeMonth"
            label="¿Cuántos meses de garantía?"
            options={[
              { value: 'one', label: 'Un mes' },
              { value: 'two', label: 'Dos meses' },
            ]}
            defaultValue="one"
          />
        </div>
      </div>
    </FormFieldsStepsContainer>
  );
};
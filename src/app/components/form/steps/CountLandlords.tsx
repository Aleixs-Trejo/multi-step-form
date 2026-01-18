'use client';

import { FormFieldsStepsContainer } from "../form-fields-steps/FormFieldsStepsContainer";
import { FormFieldSelect } from "./ui/FormFieldSelect";

export const CountLandlords = () => {
  return (
    <FormFieldsStepsContainer title="Elija el número de propietarios">
      <div className="w-full flex flex-col gap-4">
        <div className="flex w-full">
          <FormFieldSelect
            name="countLandlors"
            label="¿Cuántos propietarios son?"
            options={[
              { value: '1', label: '1' },
              { value: '2', label: '2' },
              { value: '3', label: '3' },
            ]}
            defaultValue="1"
          />
        </div>
      </div>
    </FormFieldsStepsContainer>
  );
};
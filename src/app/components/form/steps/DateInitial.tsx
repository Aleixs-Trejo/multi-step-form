"use client";

import { FormFieldsStepsContainer } from "../form-fields-steps/FormFieldsStepsContainer";
import { FormFieldDate } from "./ui/FormFieldDate";

export const DateInitial = () => {
  // Obtenemos los datos del padre

  return (
    <FormFieldsStepsContainer title="Completa la información">
      <div className="w-full flex flex-col gap-4">
        <div className="flex w-full">
          <FormFieldDate
            name="dateInitial"
            label="Fecha de inicio del arrendamiento"
            required="Debe ingresar una fecha válida"
            minDateTomorrow
          />
        </div>
      </div>
    </FormFieldsStepsContainer>
  );
};

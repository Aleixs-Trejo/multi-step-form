'use client';

import { FormFieldsStepsContainer } from "../form-fields-steps/FormFieldsStepsContainer";
import { FormFieldSelect } from "./ui/FormFieldSelect";

export const PaymentMethod = () => {
  return (
    <FormFieldsStepsContainer title="Completa la información">
      <div className="w-full flex flex-col gap-4">
        <div className="flex w-full">
          <FormFieldSelect
            name="howPay"
            label="Dirección del arrendatario"
            required="Debe seleccionar la forma de pago"
            options={[
              { value: "cash", label: "Efectivo" },
              { value: "bank", label: "Transferencia bancaria" },
              { value: "other", label: "Otro" },
            ]}
          />
        </div>
      </div>
    </FormFieldsStepsContainer>
  );
};
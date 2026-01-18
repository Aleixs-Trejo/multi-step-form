'use client';

import { useEffect, useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { useFormStore } from "@/store";
import { MultiStepForm } from "@/interfaces";
import { useShallow } from "zustand/shallow";
import { RenderStep } from "../steps/ui/StepRenderer";

export const FormFieldsSteps = () => {
  const [loaded, setLoaded] = useState(true);

  const multiStepForm = useFormStore(useShallow(state => state.multiStepForm));
  const currentStep = useFormStore(useShallow(state => state.currentStep));
  const getVisibleSteps = useFormStore(useShallow(state => state.getVisibleSteps));
  const getCurrentStepConfig = useFormStore(useShallow(state => state.getCurrentStepConfig));
  const goToNextVisibleStep = useFormStore(useShallow(state => state.goToNextVisibleStep));
  const goToPrevVisibleStep = useFormStore(useShallow(state => state.goToPrevVisibleStep));
  const updateFormFields = useFormStore(state => state.updateFormFields);
  const markStepAsCompleted = useFormStore(useShallow(state => state.markStepAsCompleted)); 

  const methods = useForm<MultiStepForm>({
    mode: "onChange",
  });

  const { trigger, watch, reset } = methods;
  
  useEffect(() => {
    const suscription = watch(value => updateFormFields(value));
    return () => suscription.unsubscribe();
  }, [watch, updateFormFields]);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 0);
  }, []);

  useEffect(() => {
    if (multiStepForm.fullNameCustomer) {
      reset(multiStepForm);
    }
  }, [multiStepForm, reset]);
  
  if (!loaded) return <div>Loading...</div>;

  const visibleSteps = getVisibleSteps();
  const stepConfig = getCurrentStepConfig();

  if (!stepConfig) return <div>Loading...</div>;

  const isLastStep = currentStep === visibleSteps.length - 1;

  const handleNextStep = async () => {
    const isStepValid = await trigger(stepConfig.fields);

    if (!isStepValid) return;

    markStepAsCompleted(stepConfig.id);
    goToNextVisibleStep();
  };

  return (
    <FormProvider {...methods}>
      <div className="w-full flex flex-col gap-8 md:w-1/3">
        <form className="w-full" onSubmit={(e) => e.preventDefault()}>
          {RenderStep(stepConfig.stepKey)}
        </form>
        <div className="w-full flex gap-2 flex-wrap">
          <button
            onClick={goToPrevVisibleStep}
            disabled={currentStep === 0}
            className="cursor-pointer px-6 py-2 bg-gray-200 text-gray-800 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 transition"
          >
            Anterior
          </button>
          <button
            onClick={handleNextStep}
            disabled={isLastStep}
            className="cursor-pointer px-6 py-2 bg-blue-600 text-white rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-700 transition"
          >
            {isLastStep ? "Finalizar" : "Siguiente"}
          </button>
        </div>
      </div>
    </FormProvider>
  );

};
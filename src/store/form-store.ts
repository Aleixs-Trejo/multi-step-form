// Zustand
import { create } from "zustand";
import { persist } from "zustand/middleware";

// Interfaces
import { MultiStepForm, StepConfig } from "@/interfaces";
import { stepsFieldsConfig } from "@/data";
import { initialFormData } from "@/data";

export interface FormStore {
  // FOrm
  multiStepForm: MultiStepForm;

  // Config de steps
  stepsConfig: StepConfig[];

  // Steps control
  currentStep: number;
  completedSteps: string[];

  // Methods
  updateFormFields: (field: Partial<MultiStepForm>) => void;
  getVisibleSteps: () => StepConfig[];
  getCurrentStepConfig: () => StepConfig | null;
  goToStep: (stepIndex: number) => void;
  goToNextVisibleStep: () => void;
  goToPrevVisibleStep: () => void;
  markStepAsCompleted: (stepId: string) => void;
  getTotalProgress: () => number;
  getNextIncompleteStep: () => number | null;
  resetForm: () => void;
}

export const useFormStore = create<FormStore>()(
  persist(
    (set, get) => ({
      multiStepForm: initialFormData,
      stepsConfig: stepsFieldsConfig,
      currentStep: 0,
      completedSteps: [],

      updateFormFields: (field) => set(state => ({ multiStepForm: { ...state.multiStepForm, ...field } })),

      goToStep: (stepIndex) => {
        const { getVisibleSteps } = get();
        const safeIndex = Math.min(Math.max(0, stepIndex), getVisibleSteps().length - 1);
        set({ currentStep: safeIndex });
      },

      getVisibleSteps: () => {
        const { stepsConfig, multiStepForm } = get();
        return stepsConfig.filter(step => !step.shouldRender || step.shouldRender(multiStepForm));
      },

      getCurrentStepConfig: () => {
        const { getVisibleSteps, currentStep } = get();
        const steps = getVisibleSteps();
        
        if (currentStep < 0 || currentStep >= steps.length) return null;
        return steps[currentStep];
      },

      goToNextVisibleStep: () => {
        const { getVisibleSteps, currentStep } = get();
        const steps = getVisibleSteps();

        const nextIndex = Math.min(currentStep + 1, steps.length - 1);
        set({ currentStep: nextIndex });
      },

      goToPrevVisibleStep: () => {
        const { currentStep } = get();
        if (currentStep > 0) {
          set({ currentStep: currentStep - 1 });
        }
      },
        
      markStepAsCompleted: (stepId) =>
        set((state) => ({
          completedSteps: Array.from(
            new Set([...state.completedSteps, stepId])
          ),
        })),

      getTotalProgress: () => {
        const { completedSteps, getVisibleSteps } = get();

        return getVisibleSteps().reduce((acc, step) => {
          return completedSteps.includes(step.id) ? acc + step.progress : acc;
        }, 0)
      },

      getNextIncompleteStep: () => {
        const { completedSteps, getVisibleSteps } = get();

        const index = getVisibleSteps().findIndex(step => !completedSteps.includes(step.id));

        return index === -1 ? null : index;
      },

      resetForm: () => set({ multiStepForm: initialFormData, currentStep: 0, completedSteps: [] })
    }),
    {
      name: "multi-step-form",
    }
  )
);

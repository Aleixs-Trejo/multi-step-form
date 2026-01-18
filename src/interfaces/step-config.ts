import { MultiStepForm } from "./";

export type StepKey =
  | "fullNameTenant"
  | "fullNameCustomer"
  | "meters"
  | "descriptionHouse"
  | "furnished"
  | "referenceHouse"
  | "duration"
  | "dateInitial"
  | "amount"
  | "currency"
  | "howPay"
  | "bankName"
  | "bankAccount"
  | "bankHolder"
  | "otherPayment"
  | "includeServices"
  | "guarantee"
  | "guaranteeMonth"
  | "guarantors"
  | "guarantorInfo"
  | "canLiveWithPets"
  | "locationSignature"
  | "dateSignature"
  | "countLandlors"
  | "uniqueLandlor";

export interface StepConfig {
  id: string;
  stepKey: StepKey;
  fields: (keyof MultiStepForm)[];
  progress: number;
  shouldRender?: (formData: MultiStepForm) => boolean;
}

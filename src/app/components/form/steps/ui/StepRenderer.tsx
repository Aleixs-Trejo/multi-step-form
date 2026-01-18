
import {
  FullNameTenant,
  FullNameCustomer,
  Meters,
  DescriptionHouse,
  Furnished,
  ReferenceHouse,
  Duration,
  DateInitial,
  Amount,
  Currency,
  PaymentMethod,
  BankName,
  BankAccount,
  BankHolder,
  OtherPayment,
  IncludeServices,
  Guarantee,
  GuaranteeMonth,
  Guarantors,
  GuarantorInfo,
  CanLiveWithPets,
  LocationSignature,
  DateSignature,
  CountLandlords,
  UniqueLandlor,
} from "../..";

const STEP_COMPONENTS = {
  fullNameTenant: FullNameTenant,
  fullNameCustomer: FullNameCustomer,
  meters: Meters,
  descriptionHouse: DescriptionHouse,
  furnished: Furnished,
  referenceHouse: ReferenceHouse,
  duration: Duration,
  dateInitial: DateInitial,
  amount: Amount,
  currency: Currency,
  howPay: PaymentMethod,
  bankName: BankName,
  bankAccount: BankAccount,
  bankHolder: BankHolder,
  otherPayment: OtherPayment,
  includeServices: IncludeServices,
  guarantee: Guarantee,
  guaranteeMonth: GuaranteeMonth,
  guarantors: Guarantors,
  guarantorInfo: GuarantorInfo,
  canLiveWithPets: CanLiveWithPets,
  locationSignature: LocationSignature,
  dateSignature: DateSignature,
  countLandlors: CountLandlords,
  uniqueLandlor: UniqueLandlor,
} as const;

export const RenderStep = (stepKey: keyof typeof STEP_COMPONENTS) => {
  const StepComponent = STEP_COMPONENTS[stepKey];

  
  if (!StepComponent) {
    return <div>No hay otro paso...</div>;
  }

  return (
    <div className="animate-fade">
      <StepComponent />
    </div>
  );
};

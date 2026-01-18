export interface MultiStepForm {
  fullNameTenant: string;
  fullNameCustomer: string;
  meters: string;
  descriptionHouse: string;
  furnished: boolean;
  referenceHouse: string;
  duration: string;
  dateInitial: string;
  amount: string;
  currency: 'PEN' | 'EUR' | 'USD';
  howPay: 'cash' | 'bank' | 'other';
  bankName?: string;
  bankAccount?: string;
  bankHolder?: string;
  otherPayment?: string;
  includeServices: boolean;
  guarantee: boolean;
  guaranteeMonth?: 'one' | 'two';
  guarantors: boolean;
  guarantorInfo?: string;
  canLiveWithPets: boolean;
  locationSignature: string;
  dateSignature: string;
  countLandlors: '1' | '2' | '3';
  uniqueLandlor: 'natural' | 'juridical';
}
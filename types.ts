
export interface BenefitPackage {
  name: string;
  totalLimit: string;
  hospitalFee: string;
  surgery: string;
  emergency: string;
  transport: string;
  subsidyPrivate: string;
  subsidyPublic: string;
  burial: string;
  preInpatient: string;
  postInpatient: string;
  homeCare: string;
}

export interface OutpatientBenefit {
  name: string;
  yearlyLimit: string;
  perVisitLimit: string;
  physicalTherapy: string;
}

export interface MaternityBenefit {
  name: string;
  yearlyLimit: string;
  dailyLimit: string;
  neonatal: string;
  checkup: string;
}

export interface DentalBenefit {
  name: string;
  yearlyLimit: string;
  scalingLimit: string;
}

export enum InsurancePackage {
  VIP = 'VIP',
  SPECIAL = 'Gói đặc biệt',
  BASIC = 'Gói cơ bản'
}

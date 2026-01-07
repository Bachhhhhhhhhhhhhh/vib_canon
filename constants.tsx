
import React from 'react';
import { Shield, HeartPulse, Baby, Activity, AlertCircle, FileText, HelpCircle, Phone, Info } from 'lucide-react';
import { InsurancePackage, BenefitPackage, OutpatientBenefit, MaternityBenefit, DentalBenefit } from './types';

export const INPATIENT_DATA: Record<InsurancePackage, BenefitPackage> = {
  [InsurancePackage.VIP]: {
    name: 'VIP',
    totalLimit: '300.000.000 VNĐ/năm',
    hospitalFee: '15.000.000 VNĐ/ngày',
    surgery: 'Theo hạn mức điều trị nội trú',
    emergency: 'Theo hạn mức điều trị nội trú',
    transport: 'Theo hạn mức điều trị nội trú',
    subsidyPrivate: '450.000 VNĐ/ngày',
    subsidyPublic: '900.000 VNĐ/ngày',
    burial: '6.000.000 VNĐ',
    preInpatient: '15.500.000 VNĐ',
    postInpatient: '15.500.000 VNĐ',
    homeCare: '15.500.000 VNĐ'
  },
  [InsurancePackage.SPECIAL]: {
    name: 'Gói đặc biệt',
    totalLimit: '200.000.000 VNĐ/năm',
    hospitalFee: '13.000.000 VNĐ/ngày',
    surgery: 'Theo hạn mức điều trị nội trú',
    emergency: 'Theo hạn mức điều trị nội trú',
    transport: 'Theo hạn mức điều trị nội trú',
    subsidyPrivate: '300.000 VNĐ/ngày',
    subsidyPublic: '600.000 VNĐ/ngày',
    burial: '5.000.000 VNĐ',
    preInpatient: '14.000.000 VNĐ',
    postInpatient: '10.400.000 VNĐ',
    homeCare: '10.400.000 VNĐ'
  },
  [InsurancePackage.BASIC]: {
    name: 'Gói cơ bản',
    totalLimit: '120.000.000 VNĐ/năm',
    hospitalFee: '9.000.000 VNĐ/ngày',
    surgery: 'Theo hạn mức điều trị nội trú',
    emergency: 'Theo hạn mức điều trị nội trú',
    transport: 'Theo hạn mức điều trị nội trú',
    subsidyPrivate: '200.000 VNĐ/ngày',
    subsidyPublic: '400.000 VNĐ/ngày',
    burial: '4.000.000 VNĐ',
    preInpatient: '12.000.000 VNĐ',
    postInpatient: '8.000.000 VNĐ',
    homeCare: '8.000.000 VNĐ'
  }
};

export const OUTPATIENT_DATA: Record<InsurancePackage, OutpatientBenefit> = {
  [InsurancePackage.VIP]: {
    name: 'VIP',
    yearlyLimit: '25.000.000 VNĐ/năm',
    perVisitLimit: '10.000.000 VNĐ/lần',
    physicalTherapy: '300.000 VNĐ/ngày'
  },
  [InsurancePackage.SPECIAL]: {
    name: 'Gói đặc biệt',
    yearlyLimit: '20.000.000 VNĐ/năm',
    perVisitLimit: '8.000.000 VNĐ/lần',
    physicalTherapy: '200.000 VNĐ/ngày'
  },
  [InsurancePackage.BASIC]: {
    name: 'Gói cơ bản',
    yearlyLimit: '15.000.000 VNĐ/năm',
    perVisitLimit: '5.000.000 VNĐ/lần',
    physicalTherapy: '150.000 VNĐ/ngày'
  }
};

export const MATERNITY_DATA: Record<InsurancePackage, MaternityBenefit> = {
  [InsurancePackage.VIP]: {
    name: 'VIP',
    yearlyLimit: '40.000.000 VNĐ/năm',
    dailyLimit: '8.000.000 VNĐ/ngày',
    neonatal: '900.000 VNĐ',
    checkup: '2.000.000 VNĐ'
  },
  [InsurancePackage.SPECIAL]: {
    name: 'Gói đặc biệt',
    yearlyLimit: '30.000.000 VNĐ/năm',
    dailyLimit: '6.000.000 VNĐ/ngày',
    neonatal: '600.000 VNĐ',
    checkup: '1.200.000 VNĐ'
  },
  [InsurancePackage.BASIC]: {
    name: 'Gói cơ bản',
    yearlyLimit: '20.000.000 VNĐ/năm',
    dailyLimit: '4.000.000 VNĐ/ngày',
    neonatal: '300.000 VNĐ',
    checkup: '1.000.000 VNĐ'
  }
};

export const DENTAL_DATA: Record<InsurancePackage, DentalBenefit> = {
  [InsurancePackage.VIP]: {
    name: 'VIP',
    yearlyLimit: '10.000.000 VNĐ/năm',
    scalingLimit: '800.000 VNĐ/lần'
  },
  [InsurancePackage.SPECIAL]: {
    name: 'Gói đặc biệt',
    yearlyLimit: '8.000.000 VNĐ/năm',
    scalingLimit: '600.000 VNĐ/lần'
  },
  [InsurancePackage.BASIC]: {
    name: 'Gói cơ bản',
    yearlyLimit: '5.000.000 VNĐ/năm',
    scalingLimit: '400.000 VNĐ/lần'
  }
};

export const NAVIGATION = [
  { id: 'home', label: 'Trang chủ', icon: <Info className="w-5 h-5" /> },
  { id: 'benefits', label: 'Quyền lợi', icon: <Shield className="w-5 h-5" /> },
  { id: 'exclusions', label: 'Loại trừ', icon: <AlertCircle className="w-5 h-5" /> },
  { id: 'claims', label: 'Bồi thường', icon: <FileText className="w-5 h-5" /> },
  { id: 'faq', label: 'Hỏi đáp', icon: <HelpCircle className="w-5 h-5" /> },
];

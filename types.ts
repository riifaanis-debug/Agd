
export interface Party {
  name: string;
  idOrCr: string;
  role: string;
  email: string;
  phone?: string;
  description?: string;
}

export interface FinancialItem {
  label: string;
  accountNumber: string;
  amount: number;
}

export interface Article {
  title: string;
  content: string;
  subItems?: string[];
}

export interface ContractDetails {
  contractNumber: string;
  dateHijri: string;
  dateGregorian: string;
  preamble: string;
  party1: Party;
  party2: Party;
  financials: {
    items: FinancialItem[];
    total: number;
  };
}

export enum SignState {
  VIEWING = 'VIEWING',
  VERIFYING = 'VERIFYING',
  SIGNED = 'SIGNED'
}

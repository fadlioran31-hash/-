export type ZakatType = 'livestock' | 'crops' | 'money' | 'trade' | 'minerals';

export interface LivestockNisab {
  min: number;
  max: number;
  due: string;
}

export interface ZakatCalculationResult {
  isEligible: boolean;
  dueAmount: string;
  explanation: string;
}


export enum Page {
  LOGIN = 'LOGIN',
  DASHBOARD = 'DASHBOARD',
  CLIENTS = 'CLIENTS',
  DEBT_CREATE = 'DEBT_CREATE',
  DEBT_LIST = 'DEBT_LIST',
  WHATSAPP = 'WHATSAPP',
  PAYMENTS = 'PAYMENTS',
  RENEGOTIATION = 'RENEGOTIATION',
  REPORTS = 'REPORTS',
  SETTINGS = 'SETTINGS'
}

export enum DebtStatus {
  A_VENCER = 'A vencer',
  VENCIDA = 'Vencida',
  NEGOCIANDO = 'Negociando',
  PAGA = 'Paga'
}

export enum PaymentStatus {
  PAGO = 'Pago',
  PARCIAL = 'Parcial'
}

export interface Client {
  id: string;
  name: string;
  whatsapp: string;
  email: string;
  doc: string;
  observations: string;
}

export interface Debt {
  id: string;
  clientId: string;
  description: string;
  totalValue: number;
  dueDate: string;
  type: 'Única' | 'Parcelada';
  numInstallments: number;
  installmentValue: number;
  interest: number;
  discount: number;
  paymentMethod: string;
  responsible: string;
  status: DebtStatus;
}

export interface PaymentRecord {
  id: string;
  clientId: string;
  debtId: string;
  amount: number;
  date: string;
  method: string;
  status: PaymentStatus;
}

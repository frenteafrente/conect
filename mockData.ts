
import { Client, Debt, DebtStatus } from './types';

export const mockClients: Client[] = [
  {
    id: '1',
    name: 'João Silva',
    whatsapp: '11999999999',
    email: 'joao@email.com',
    doc: '123.456.789-00',
    observations: 'Cliente preferencial'
  },
  {
    id: '2',
    name: 'Maria Oliveira',
    whatsapp: '11888888888',
    email: 'maria@email.com',
    doc: '987.654.321-11',
    observations: 'Paga sempre em dia'
  }
];

export const mockDebts: Debt[] = [
  {
    id: 'd1',
    clientId: '1',
    description: 'Serviço de Consultoria',
    totalValue: 1500,
    dueDate: '2024-05-20',
    type: 'Única',
    numInstallments: 1,
    installmentValue: 1500,
    interest: 0,
    discount: 0,
    paymentMethod: 'Pix',
    responsible: 'Admin',
    status: DebtStatus.VENCIDA
  },
  {
    id: 'd2',
    clientId: '2',
    description: 'Assinatura Anual',
    totalValue: 2400,
    dueDate: '2024-06-15',
    type: 'Parcelada',
    numInstallments: 12,
    installmentValue: 200,
    interest: 0,
    discount: 50,
    paymentMethod: 'Cartão',
    responsible: 'Financeiro',
    status: DebtStatus.A_VENCER
  }
];

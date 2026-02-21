
import React, { useState, useEffect } from 'react';
import { Page, Client, Debt, DebtStatus, PaymentStatus } from './types';
import { mockClients, mockDebts } from './mockData';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Clients from './pages/Clients';
import DebtCreate from './pages/DebtCreate';
import DebtList from './pages/DebtList';
import WhatsApp from './pages/WhatsApp';
import Payments from './pages/Payments';
import Renegotiation from './pages/Renegotiation';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';

interface Toast {
  id: number;
  message: string;
  type: 'success' | 'error';
}

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.LOGIN);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [clients, setClients] = useState<Client[]>(mockClients);
  const [debts, setDebts] = useState<Debt[]>(mockDebts);
  const [selectedDebt, setSelectedDebt] = useState<Debt | null>(null);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = (message: string, type: 'success' | 'error' = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => removeToast(id), 4000);
  };

  const removeToast = (id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const handleLogin = () => {
    setCurrentPage(Page.DASHBOARD);
    addToast('Bem-vindo ao Cobrança Smart!');
  };
  
  const handleLogout = () => setCurrentPage(Page.LOGIN);

  const navigateTo = (page: Page, data?: any) => {
    if (page === Page.WHATSAPP) {
      if (data?.id) setSelectedDebt(data);
      else if (data?.clientId) {
        const d = debts.find(debt => debt.clientId === data.clientId);
        setSelectedDebt(d || null);
      }
    }
    if (page === Page.RENEGOTIATION && data) setSelectedDebt(data);
    if (page === Page.PAYMENTS && data) setSelectedDebt(data);
    if (page === Page.DEBT_CREATE && data) setSelectedClient(data);
    setCurrentPage(page);
  };

  const updateDebtStatus = (id: string, status: DebtStatus) => {
    setDebts(debts.map(d => d.id === id ? { ...d, status } : d));
    addToast(`Status da dívida atualizado para ${status}`);
  };

  const registerPayment = (debtId: string, amount: number) => {
    setDebts(prev => prev.map(d => {
      if (d.id === debtId) {
        const isFull = amount >= d.totalValue;
        return { ...d, status: isFull ? DebtStatus.PAGA : DebtStatus.NEGOCIANDO };
      }
      return d;
    }));
    addToast('Pagamento registrado com sucesso!');
    setCurrentPage(Page.DEBT_LIST);
  };

  const handleRenegotiationSuccess = (debtId: string) => {
    updateDebtStatus(debtId, DebtStatus.NEGOCIANDO);
    setCurrentPage(Page.DEBT_LIST);
  };

  const renderPage = () => {
    switch (currentPage) {
      case Page.LOGIN: return <Login onLogin={handleLogin} />;
      case Page.DASHBOARD: return <Dashboard debts={debts} navigateTo={navigateTo} />;
      case Page.CLIENTS: return (
        <Clients 
          clients={clients} 
          onAddClient={(c) => {
            setClients([...clients, c]);
            addToast('Cliente cadastrado com sucesso!');
          }} 
          navigateTo={navigateTo}
        />
      );
      case Page.DEBT_CREATE: return (
        <DebtCreate 
          clients={clients} 
          preSelectedClient={selectedClient}
          onSave={(d) => {
            setDebts([...debts, d]);
            addToast('Dívida cadastrada com sucesso!');
            setCurrentPage(Page.DEBT_LIST);
          }} 
        />
      );
      case Page.DEBT_LIST: return (
        <DebtList 
          debts={debts} 
          clients={clients} 
          navigateTo={navigateTo}
          onUpdateStatus={updateDebtStatus}
        />
      );
      case Page.WHATSAPP: return <WhatsApp debt={selectedDebt} clients={clients} />;
      case Page.PAYMENTS: return (
        <Payments 
          debt={selectedDebt} 
          clients={clients} 
          onSuccess={registerPayment} 
        />
      );
      case Page.RENEGOTIATION: return (
        <Renegotiation 
          debt={selectedDebt} 
          clients={clients} 
          onSuccess={handleRenegotiationSuccess}
        />
      );
      case Page.REPORTS: return <Reports debts={debts} clients={clients} />;
      case Page.SETTINGS: return <Settings />;
      default: return <Dashboard debts={debts} navigateTo={navigateTo} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
      <Sidebar 
        isOpen={isSidebarOpen} 
        activePage={currentPage} 
        onNavigate={navigateTo} 
        onLogout={handleLogout}
      />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          title={currentPage === Page.DEBT_CREATE ? 'Nova Dívida' : currentPage.replace('_', ' ')} 
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} 
        />
        
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-7xl mx-auto">
            {renderPage()}
          </div>
        </main>
      </div>

      <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3">
        {toasts.map((t) => (
          <div 
            key={t.id} 
            className={`flex items-center gap-3 px-4 py-3 rounded-2xl shadow-xl border bg-white animate-in slide-in-from-right duration-300 ${
              t.type === 'success' ? 'border-emerald-100' : 'border-red-100'
            }`}
          >
            {t.type === 'success' ? (
              <CheckCircle2 size={20} className="text-emerald-500" />
            ) : (
              <AlertCircle size={20} className="text-red-500" />
            )}
            <span className="text-sm font-medium text-slate-700">{t.message}</span>
            <button onClick={() => removeToast(t.id)} className="text-slate-400 hover:text-slate-600 ml-2">
              <X size={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;

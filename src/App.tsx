import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { Correction } from './components/Correction';
import { CorrectionReport } from './components/CorrectionReport';
import { Contracts } from './components/Contracts';
import { Receivables } from './components/Receivables';
import { EditContract } from './components/EditContract';
import { Login } from './components/Login';
import { Menu, BarChart3 } from 'lucide-react';
import { Contract, Receivable } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  
  // Real state for testing
  const [contracts, setContracts] = useState<Contract[]>([]);
  const [receivables, setReceivables] = useState<Receivable[]>([]);

  useEffect(() => {
    // Simulate initial loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleLogin = (userData: any) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
  };

  if (loading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-bg-main">
        <div className="flex flex-col items-center gap-6">
          <div className="w-16 h-16 border-4 border-brand border-t-transparent rounded-full animate-spin shadow-[0_0_20px_rgba(255,193,7,0.2)]" />
          <p className="text-gray-500 font-black uppercase tracking-[0.3em] text-xs animate-pulse">Iniciando Seu Controle de Vendas</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  const addContract = (contract: Contract) => {
    setContracts(prev => [contract, ...prev]);
  };

  const addReceivable = (receivable: Receivable) => {
    setReceivables(prev => [receivable, ...prev]);
  };

  const deleteReceivable = (id: string) => {
    setReceivables(prev => prev.filter(r => r.id !== id));
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard user={user} contracts={contracts} onAddContract={addContract} />;
      case 'correction': return <Correction contracts={contracts} receivables={receivables} />;
      case 'correction-report': return <CorrectionReport contracts={contracts} receivables={receivables} />;
      case 'contracts': return <Contracts contracts={contracts} />;
      case 'receivables': return <Receivables contracts={contracts} receivables={receivables} onAddReceivable={addReceivable} onDeleteReceivable={deleteReceivable} />;
      case 'edit': return <EditContract />;
      default: return <Dashboard user={user} contracts={contracts} onAddContract={addContract} />;
    }
  };

  return (
    <div className="min-h-screen bg-bg-main flex text-white font-sans selection:bg-brand selection:text-black">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
        onLogout={handleLogout}
        user={user}
      />
      
      <main className="flex-1 lg:ml-64 min-h-screen relative">
        {/* Mobile Header */}
        <header className="lg:hidden bg-bg-card border-b border-border-subtle p-6 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand rounded-xl flex items-center justify-center shadow-[0_0_15px_rgba(255,193,7,0.3)]">
              <BarChart3 className="text-black w-6 h-6" />
            </div>
            <span className="font-black text-xl tracking-tighter uppercase">Cadastro de Contrato</span>
          </div>
          <button 
            onClick={() => setIsMobileMenuOpen(true)}
            className="p-3 bg-bg-main border border-border-subtle rounded-xl hover:border-brand/30 transition-all"
          >
            <Menu className="w-6 h-6 text-gray-400" />
          </button>
        </header>

        <div className="max-w-[1600px] mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}

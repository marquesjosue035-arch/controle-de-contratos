import React from 'react';
import { LayoutDashboard, FileText, Wallet, XCircle, BarChart3, LogOut, Menu, X, Users, Settings, Edit3, Database } from 'lucide-react';
import { cn } from '../lib/utils';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (open: boolean) => void;
  onLogout: () => void;
  user: any;
}

const menuItems = [
  { id: 'dashboard', label: 'Início', icon: LayoutDashboard },
  { id: 'correction', label: 'Correção', icon: Settings },
  { id: 'correction-report', label: 'Relatório de Correção', icon: BarChart3 },
  { id: 'contracts', label: 'Contratos', icon: FileText },
  { id: 'receivables', label: 'Recebimentos', icon: Wallet },
  { id: 'edit', label: 'Editar', icon: Edit3 },
];

export function Sidebar({ activeTab, setActiveTab, isMobileMenuOpen, setIsMobileMenuOpen, onLogout, user }: SidebarProps) {
  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/80 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={cn(
        "fixed top-0 left-0 h-full w-72 bg-bg-card border-r border-border-subtle z-50 transition-transform duration-300 lg:translate-x-0 shadow-[20px_0_50px_rgba(0,0,0,0.5)]",
        isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-8 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-brand rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(255,215,0,0.2)] rotate-6">
                <BarChart3 className="text-black w-6 h-6 -rotate-6" />
              </div>
              <div className="flex flex-col">
                <span className="font-black text-lg text-white tracking-tighter leading-none uppercase">CADASTRO DE CONTRATO</span>
                <span className="text-[8px] font-black text-gray-500 uppercase tracking-[0.3em] mt-1">Premium Edition</span>
              </div>
            </div>
            <button className="lg:hidden" onClick={() => setIsMobileMenuOpen(false)}>
              <X className="w-6 h-6 text-gray-500" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-6 space-y-2 mt-4">
            <p className="text-[10px] font-black text-gray-600 uppercase tracking-[0.2em] mb-4 ml-4">Menu Principal</p>
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsMobileMenuOpen(false);
                }}
                className={cn(
                  "w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-sm font-bold transition-all group relative overflow-hidden",
                  activeTab === item.id 
                    ? "bg-brand text-black shadow-[0_10px_20px_rgba(255,215,0,0.1)]" 
                    : "text-gray-500 hover:bg-bg-hover hover:text-white"
                )}
              >
                <item.icon className={cn("w-5 h-5 transition-transform group-hover:scale-110", activeTab === item.id ? "text-black" : "text-gray-600 group-hover:text-brand")} />
                {item.label}
                {activeTab === item.id && (
                  <div className="absolute right-4 w-1.5 h-1.5 bg-black rounded-full" />
                )}
              </button>
            ))}
          </nav>

          {/* User Section */}
          <div className="p-6 border-t border-border-subtle bg-bg-main/50">
            <div className="bg-bg-card border border-border-subtle p-4 rounded-2xl mb-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center border border-gray-700">
                <Users className="text-gray-400 w-5 h-5" />
              </div>
              <div className="flex flex-col overflow-hidden">
                <span className="text-xs font-black text-white truncate">{user?.name || 'Usuário'}</span>
                <span className="text-[10px] font-bold text-gray-500 truncate">{user?.email || 'email@exemplo.com'}</span>
              </div>
            </div>
            <button 
              onClick={onLogout}
              className="w-full flex items-center gap-3 px-5 py-4 rounded-2xl text-sm font-black text-rose-500 hover:bg-rose-500/10 transition-all group"
            >
              <LogOut className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              SAIR DA PLATAFORMA
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}

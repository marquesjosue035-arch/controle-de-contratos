import React, { useState } from 'react';
import { Search, Plus, Filter, MoreHorizontal, FileText, CheckCircle2, XCircle, Clock } from 'lucide-react';
import { formatCurrency, cn } from '../lib/utils';
import { Contract } from '../types';
import { CurrencyDisplay } from './CurrencyDisplay';

export function Contracts({ contracts }: { contracts: Contract[] }) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredContracts = contracts.filter(c => 
    c.numeroContrato.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 lg:p-10 space-y-10 bg-bg-main min-h-screen">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-brand rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(255,193,7,0.2)]">
            <FileText className="text-black w-6 h-6" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-white tracking-tighter uppercase">BASE DE CONTRATOS</h1>
            <p className="text-gray-500 font-bold text-[10px] uppercase tracking-[0.2em]">Controle Principal & Histórico de Vendas</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative group min-w-[300px]">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 w-4 h-4 group-focus-within:text-brand transition-colors" />
            <input 
              type="text" 
              placeholder="Buscar contrato..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-bg-card border border-border-subtle rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-gray-700 focus:outline-none focus:border-brand/50 transition-all text-sm font-bold"
            />
          </div>
          <button className="bg-bg-card border border-border-subtle text-gray-400 px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest hover:text-white hover:border-brand/30 transition-all flex items-center gap-3">
            <Filter className="w-4 h-4" />
            FILTRAR
          </button>
        </div>
      </div>

      {/* Table Section */}
      <div className="card-premium p-0 overflow-hidden bg-[#1A1A1A]">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-bg-main/50 border-b border-border-subtle">
                <th className="px-6 py-6 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">ID</th>
                <th className="px-6 py-6 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Abertura</th>
                <th className="px-6 py-6 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">1ª Parcela</th>
                <th className="px-6 py-6 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Nº Contrato</th>
                <th className="px-6 py-6 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Valor</th>
                <th className="px-6 py-6 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">%</th>
                <th className="px-6 py-6 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Vezes</th>
                <th className="px-6 py-6 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Entrada</th>
                <th className="px-6 py-6 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Saldo</th>
                <th className="px-6 py-6 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Função</th>
                <th className="px-6 py-6 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Comissão</th>
                <th className="px-6 py-6 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Recebido</th>
                <th className="px-6 py-6 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {filteredContracts.map((contract) => (
                <tr key={contract.id} className="hover:bg-bg-hover transition-colors group">
                  <td className="px-6 py-6 text-[10px] font-black text-gray-600">#{contract.id}</td>
                  <td className="px-6 py-6 text-[11px] font-bold text-gray-400">{contract.abertura}</td>
                  <td className="px-6 py-6 text-[11px] font-bold text-gray-400">{contract.primeiraParcela}</td>
                  <td className="px-6 py-6 text-xs font-black text-white">{contract.numeroContrato}</td>
                  <td className="px-6 py-6 min-w-[140px]">
                    <CurrencyDisplay 
                      value={contract.valorContrato} 
                      labelClassName="text-white"
                      compactThreshold={1000000}
                    />
                  </td>
                  <td className="px-6 py-6 text-xs font-black text-brand">{contract.comissionamentoPercent}%</td>
                  <td className="px-6 py-6 text-xs font-black text-gray-400">{contract.divididaEm}x</td>
                  <td className="px-6 py-6 min-w-[140px]">
                    <CurrencyDisplay 
                      value={contract.entrada} 
                      labelClassName="text-white"
                      compactThreshold={1000000}
                    />
                  </td>
                  <td className="px-6 py-6 min-w-[140px]">
                    <CurrencyDisplay 
                      value={contract.saldo} 
                      labelClassName="text-gray-400"
                      compactThreshold={1000000}
                    />
                  </td>
                  <td className="px-6 py-6 text-[10px] font-black text-gray-500 uppercase tracking-widest">{contract.funcao}</td>
                  <td className="px-6 py-6 min-w-[120px]">
                    <CurrencyDisplay 
                      value={contract.comissao} 
                      labelClassName="text-brand"
                      compactThreshold={1000000}
                    />
                  </td>
                  <td className="px-6 py-6 min-w-[120px]">
                    <CurrencyDisplay 
                      value={contract.totalRecebido} 
                      labelClassName="text-emerald-500"
                      compactThreshold={1000000}
                    />
                  </td>
                  <td className="px-6 py-6">
                    <StatusBadge status={contract.status} />
                  </td>
                </tr>
              ))}
              {filteredContracts.length === 0 && (
                <tr>
                  <td colSpan={13} className="px-6 py-20 text-center text-gray-600 font-black uppercase tracking-[0.3em] text-xs">
                    Nenhum contrato encontrado
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles: any = {
    ATIVO: "bg-blue-500/10 text-blue-500 border-blue-500/20",
    QUITADO: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
    CANCELADO: "bg-rose-500/10 text-rose-500 border-rose-500/20",
  };

  const icons: any = {
    ATIVO: Clock,
    QUITADO: CheckCircle2,
    CANCELADO: XCircle,
  };

  const Icon = icons[status];

  return (
    <div className={cn("inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-[10px] font-black uppercase tracking-widest", styles[status])}>
      <Icon className="w-3 h-3" />
      {status}
    </div>
  );
}

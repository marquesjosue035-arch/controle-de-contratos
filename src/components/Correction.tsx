import React, { useState } from 'react';
import { Settings, Play, FileText, ChevronDown, CheckCircle2, XCircle, AlertTriangle, Clock } from 'lucide-react';
import { formatCurrency, cn } from '../lib/utils';

import { Contract, Receivable } from '../types';

export function Correction({ contracts, receivables }: { contracts: Contract[]; receivables: Receivable[] }) {
  const [status, setStatus] = useState('ESPERANDO');

  const correctionData = contracts.map(contract => {
    const received = receivables
      .filter(r => r.numeroContrato === contract.numeroContrato)
      .reduce((acc, r) => acc + r.valor, 0);
    
    let status: string = 'NÃO RECEBI';
    if (contract.status === 'CANCELADO') status = 'CANCELADO';
    else if (received >= contract.valorContrato) status = 'QUITADO';
    else if (received > 0) status = 'PARCIAL';

    return {
      id: contract.id,
      numeroContrato: contract.numeroContrato,
      estimativa: contract.valorContrato,
      recebido: received,
      status
    };
  });

  return (
    <div className="p-6 lg:p-10 space-y-10 bg-bg-main min-h-screen">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-brand rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(255,193,7,0.2)]">
            <Settings className="text-black w-6 h-6" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-white tracking-tighter uppercase">CORREÇÃO</h1>
            <p className="text-gray-500 font-bold text-[10px] uppercase tracking-[0.2em]">Ajuste de Fluxo & Auditoria de Recebimentos</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="bg-bg-card border border-border-subtle px-6 py-3 rounded-2xl flex items-center gap-4">
            <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Status Atual</span>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-brand rounded-full animate-pulse" />
              <span className="text-sm font-black text-brand uppercase tracking-widest">{status}</span>
            </div>
          </div>
          <button 
            onClick={() => setStatus('EM PROCESSAMENTO')}
            className="bg-brand text-black font-black px-8 py-4 rounded-2xl text-xs uppercase tracking-[0.2em] hover:scale-[1.02] active:scale-[0.98] transition-all shadow-[0_10px_30px_rgba(255,193,7,0.2)] flex items-center gap-3"
          >
            <Play className="w-4 h-4 fill-black" />
            INICIAR CORREÇÃO
          </button>
        </div>
      </div>

      {/* Config Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="card-premium p-8 bg-[#1A1A1A] space-y-6">
          <h3 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2">
            <Settings className="w-4 h-4 text-brand" />
            Configurações de Borderô
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Dia de Fechamento</label>
              <input type="number" placeholder="Ex: 15" className="w-full" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Gerar Relatório</label>
              <div className="bg-bg-input text-black border-none rounded-lg px-4 py-2 flex items-center justify-between cursor-pointer">
                <span className="text-sm font-bold">MENSAL</span>
                <ChevronDown className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>

        <div className="card-premium p-8 bg-[#1A1A1A] flex items-center justify-between border-brand/20">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-brand/10 rounded-2xl flex items-center justify-center border border-brand/20">
              <FileText className="text-brand w-8 h-8" />
            </div>
            <div>
              <h4 className="text-lg font-black text-white uppercase tracking-widest">Relatório Consolidado</h4>
              <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mt-1">Pronto para exportação</p>
            </div>
          </div>
          <button className="bg-bg-main border border-border-subtle text-white font-black px-6 py-3 rounded-xl text-[10px] uppercase tracking-widest hover:border-brand/30 transition-all">
            BAIXAR PDF
          </button>
        </div>
      </div>

      {/* Table Section */}
      <div className="card-premium p-0 overflow-hidden bg-[#1A1A1A]">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-bg-main/50 border-b border-border-subtle">
                <th className="px-8 py-6 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Nº Contrato</th>
                <th className="px-8 py-6 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Estimativa</th>
                <th className="px-8 py-6 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Recebido</th>
                <th className="px-8 py-6 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Status</th>
                <th className="px-8 py-6 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {correctionData.map((item) => (
                <tr key={item.id} className="hover:bg-bg-hover transition-colors group">
                  <td className="px-8 py-6">
                    <span className="text-sm font-black text-white">{item.numeroContrato}</span>
                  </td>
                  <td className="px-8 py-6">
                    <span className="text-sm font-black text-gray-400">{formatCurrency(item.estimativa)}</span>
                  </td>
                  <td className="px-8 py-6">
                    <span className="text-sm font-black text-white">{formatCurrency(item.recebido)}</span>
                  </td>
                  <td className="px-8 py-6">
                    <StatusBadge status={item.status} />
                  </td>
                  <td className="px-8 py-6">
                    <button className="text-[10px] font-black text-brand uppercase tracking-widest hover:underline">
                      Ajustar
                    </button>
                  </td>
                </tr>
              ))}
              {correctionData.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-8 py-12 text-center">
                    <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest">Nenhum dado para correção</p>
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
    QUITADO: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
    CANCELADO: "bg-rose-500/10 text-rose-500 border-rose-500/20",
    'NÃO RECEBI': "bg-brand/10 text-brand border-brand/20",
    PARCIAL: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  };

  const icons: any = {
    QUITADO: CheckCircle2,
    CANCELADO: XCircle,
    'NÃO RECEBI': AlertTriangle,
    PARCIAL: Clock,
  };

  const Icon = icons[status];

  return (
    <div className={cn("inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-[10px] font-black uppercase tracking-widest", styles[status])}>
      <Icon className="w-3 h-3" />
      {status}
    </div>
  );
}

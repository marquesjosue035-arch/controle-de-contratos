import React from 'react';
import { BarChart3, Users, Calendar, Download, FileText } from 'lucide-react';
import { formatCurrency, cn } from '../lib/utils';

import { Contract, Receivable } from '../types';

export function CorrectionReport({ contracts, receivables }: { contracts: Contract[]; receivables: Receivable[] }) {
  const reportData = contracts.map(contract => {
    const contractReceivables = receivables.filter(r => r.numeroContrato === contract.numeroContrato);
    const totalReceived = contractReceivables.reduce((acc, r) => acc + r.valor, 0);
    const lastReceivable = contractReceivables.sort((a, b) => new Date(b.data).getTime() - new Date(a.data).getTime())[0];

    return {
      id: contract.id,
      abertura: contract.abertura,
      primeiraParcela: contract.primeiraParcela,
      numeroContrato: contract.numeroContrato,
      valor: contract.valorContrato,
      percent: contract.comissionamentoPercent,
      entrada: contract.entrada,
      saldo: contract.saldo,
      funcao: contract.funcao,
      comissao: contract.comissao,
      totalRecebido: totalReceived,
      faltante: Math.max(0, contract.valorContrato - totalReceived),
      ultimoRecebimento: lastReceivable ? lastReceivable.data : '-',
    };
  });

  return (
    <div className="p-6 lg:p-10 space-y-10 bg-bg-main min-h-screen">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-brand rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(255,193,7,0.2)]">
            <BarChart3 className="text-black w-6 h-6" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-white tracking-tighter uppercase">RELATÓRIO DE CORREÇÃO</h1>
            <p className="text-gray-500 font-bold text-[10px] uppercase tracking-[0.2em]">Auditoria Detalhada de Comissões & Recebíveis</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="bg-bg-card border border-border-subtle px-6 py-3 rounded-2xl flex items-center gap-6">
            <div className="flex flex-col">
              <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Colaborador</span>
              <span className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
                <Users className="w-3 h-3 text-brand" />
                Marques Josué
              </span>
            </div>
            <div className="w-px h-8 bg-border-subtle" />
            <div className="flex flex-col">
              <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Revisado em</span>
              <span className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
                <Calendar className="w-3 h-3 text-brand" />
                {new Date().toLocaleDateString('pt-BR')}
              </span>
            </div>
          </div>
          <button className="bg-brand text-black font-black px-8 py-4 rounded-2xl text-xs uppercase tracking-[0.2em] hover:scale-[1.02] active:scale-[0.98] transition-all shadow-[0_10px_30px_rgba(255,193,7,0.2)] flex items-center gap-3">
            <Download className="w-4 h-4" />
            EXPORTAR XLS
          </button>
        </div>
      </div>

      {/* Table Section */}
      <div className="card-premium p-0 overflow-hidden bg-[#1A1A1A]">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-bg-main/50 border-b border-border-subtle">
                <th className="px-6 py-6 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Abertura</th>
                <th className="px-6 py-6 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">1ª Parcela</th>
                <th className="px-6 py-6 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Nº Contrato</th>
                <th className="px-6 py-6 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Valor</th>
                <th className="px-6 py-6 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">%</th>
                <th className="px-6 py-6 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Entrada</th>
                <th className="px-6 py-6 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Saldo</th>
                <th className="px-6 py-6 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Função</th>
                <th className="px-6 py-6 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Comissão</th>
                <th className="px-6 py-6 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Recebido</th>
                <th className="px-6 py-6 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Faltante</th>
                <th className="px-6 py-6 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Último Rec.</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {reportData.map((item) => (
                <tr key={item.id} className="hover:bg-bg-hover transition-colors group">
                  <td className="px-6 py-6 text-[11px] font-bold text-gray-400">{item.abertura}</td>
                  <td className="px-6 py-6 text-[11px] font-bold text-gray-400">{item.primeiraParcela}</td>
                  <td className="px-6 py-6 text-xs font-black text-white">{item.numeroContrato}</td>
                  <td className="px-6 py-6 text-xs font-black text-white">{formatCurrency(item.valor)}</td>
                  <td className="px-6 py-6 text-xs font-black text-brand">{item.percent}%</td>
                  <td className="px-6 py-6 text-xs font-black text-white">{formatCurrency(item.entrada)}</td>
                  <td className="px-6 py-6 text-xs font-black text-gray-400">{formatCurrency(item.saldo)}</td>
                  <td className="px-6 py-6 text-[10px] font-black text-gray-500 uppercase tracking-widest">{item.funcao}</td>
                  <td className="px-6 py-6 text-xs font-black text-brand">{formatCurrency(item.comissao)}</td>
                  <td className="px-6 py-6 text-xs font-black text-emerald-500">{formatCurrency(item.totalRecebido)}</td>
                  <td className="px-6 py-6 text-xs font-black text-rose-500">{formatCurrency(item.faltante)}</td>
                  <td className="px-6 py-6 text-[11px] font-bold text-gray-400">{item.ultimoRecebimento}</td>
                </tr>
              ))}
              {reportData.length === 0 && (
                <tr>
                  <td colSpan={12} className="px-6 py-12 text-center">
                    <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest">Nenhum dado para o relatório</p>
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

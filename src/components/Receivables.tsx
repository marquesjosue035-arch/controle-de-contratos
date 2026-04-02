import React, { useState } from 'react';
import { Wallet, Plus, Trash2, Search, FileText, Calendar } from 'lucide-react';
import { formatCurrency, cn } from '../lib/utils';
import { Contract, Receivable } from '../types';
import { CurrencyDisplay } from './CurrencyDisplay';

export function Receivables({ contracts, receivables, onAddReceivable, onDeleteReceivable }: { 
  contracts: Contract[]; 
  receivables: Receivable[]; 
  onAddReceivable: (r: Receivable) => void;
  onDeleteReceivable: (id: string) => void;
}) {
  const [searchContract, setSearchContract] = useState('');
  const [addForm, setAddForm] = useState({ numeroContrato: '', data: new Date().toISOString().split('T')[0], valor: '' });
  const [deleteForm, setDeleteForm] = useState({ numeroContrato: '', data: '', valor: '' });

  const handleAdd = () => {
    if (!addForm.numeroContrato || !addForm.valor) {
      alert('Preencha os campos obrigatórios');
      return;
    }
    const newReceivable: Receivable = {
      id: Math.random().toString(36).substr(2, 9),
      numeroContrato: addForm.numeroContrato,
      data: addForm.data,
      valor: Number(addForm.valor),
    };
    onAddReceivable(newReceivable);
    setAddForm({ numeroContrato: '', data: new Date().toISOString().split('T')[0], valor: '' });
  };

  const handleDelete = () => {
    const toDelete = receivables.find(r => 
      r.numeroContrato === deleteForm.numeroContrato && 
      r.data === deleteForm.data && 
      r.valor === Number(deleteForm.valor)
    );
    if (toDelete) {
      onDeleteReceivable(toDelete.id);
      setDeleteForm({ numeroContrato: '', data: '', valor: '' });
    } else {
      alert('Recebimento não encontrado');
    }
  };

  const filteredReceivables = receivables.filter(r => 
    r.numeroContrato.toLowerCase().includes(searchContract.toLowerCase())
  );

  return (
    <div className="p-6 lg:p-10 space-y-10 bg-bg-main min-h-screen">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <div className="w-12 h-12 bg-brand rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(255,193,7,0.2)]">
          <Wallet className="text-black w-6 h-6" />
        </div>
        <div>
          <h1 className="text-3xl font-black text-white tracking-tighter uppercase">RECEBIMENTOS</h1>
          <p className="text-gray-500 font-bold text-[10px] uppercase tracking-[0.2em]">Gestão de Entradas & Baixa de Parcelas</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Section 1: Lançar Recebimento */}
        <div className="card-premium p-8 bg-[#1A1A1A] space-y-6">
          <h3 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2">
            <Plus className="w-4 h-4 text-emerald-500" />
            Lançar Recebimento Manual
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Nº Contrato</label>
              <input 
                type="text" 
                placeholder="Ex: CTR-001" 
                className="w-full" 
                value={addForm.numeroContrato}
                onChange={(e) => setAddForm(prev => ({ ...prev, numeroContrato: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Data</label>
              <input 
                type="date" 
                className="w-full" 
                value={addForm.data}
                onChange={(e) => setAddForm(prev => ({ ...prev, data: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Valor</label>
              <input 
                type="number" 
                placeholder="R$ 0,00" 
                className="w-full" 
                value={addForm.valor}
                onChange={(e) => setAddForm(prev => ({ ...prev, valor: e.target.value }))}
              />
            </div>
          </div>
          <button 
            onClick={handleAdd}
            className="w-full bg-emerald-500 text-black font-black py-4 rounded-xl text-[10px] uppercase tracking-widest hover:bg-emerald-600 transition-all"
          >
            CONFIRMAR RECEBIMENTO
          </button>
        </div>

        {/* Section 2: Deletar Recebimento */}
        <div className="card-premium p-8 bg-[#1A1A1A] space-y-6 border-rose-500/20">
          <h3 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2">
            <Trash2 className="w-4 h-4 text-rose-500" />
            Deletar Recebimento
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Nº Contrato</label>
              <input 
                type="text" 
                placeholder="Ex: CTR-001" 
                className="w-full" 
                value={deleteForm.numeroContrato}
                onChange={(e) => setDeleteForm(prev => ({ ...prev, numeroContrato: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Data</label>
              <input 
                type="date" 
                className="w-full" 
                value={deleteForm.data}
                onChange={(e) => setDeleteForm(prev => ({ ...prev, data: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Valor</label>
              <input 
                type="number" 
                placeholder="R$ 0,00" 
                className="w-full" 
                value={deleteForm.valor}
                onChange={(e) => setDeleteForm(prev => ({ ...prev, valor: e.target.value }))}
              />
            </div>
          </div>
          <button 
            onClick={handleDelete}
            className="w-full bg-rose-500 text-white font-black py-4 rounded-xl text-[10px] uppercase tracking-widest hover:bg-rose-600 transition-all"
          >
            EXCLUIR REGISTRO
          </button>
        </div>
      </div>

      {/* Section 3: Buscar Contrato */}
      <div className="card-premium p-8 bg-[#1A1A1A]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <h3 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2">
            <Search className="w-4 h-4 text-brand" />
            Buscar Histórico de Contrato
          </h3>
          <div className="relative group min-w-[300px]">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 w-4 h-4 group-focus-within:text-brand transition-colors" />
            <input 
              type="text" 
              placeholder="Nº Contrato/Cota..." 
              value={searchContract}
              onChange={(e) => setSearchContract(e.target.value)}
              className="w-full bg-bg-main border border-border-subtle rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-gray-700 focus:outline-none focus:border-brand/50 transition-all text-sm font-bold"
            />
          </div>
        </div>

        <div className="bg-bg-main rounded-2xl border border-border-subtle overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-bg-card/50 border-b border-border-subtle">
                <th className="px-8 py-4 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Nº Contrato</th>
                <th className="px-8 py-4 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Data do Recebimento</th>
                <th className="px-8 py-4 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Valor Recebido</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {filteredReceivables.map((receivable) => (
                <tr key={receivable.id} className="hover:bg-bg-hover transition-colors group">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-3">
                      <FileText className="w-4 h-4 text-brand" />
                      <span className="text-sm font-black text-white">{receivable.numeroContrato}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-3">
                      <Calendar className="w-4 h-4 text-gray-600" />
                      <span className="text-sm font-bold text-gray-400">{receivable.data}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <CurrencyDisplay 
                      value={receivable.valor} 
                      labelClassName="text-emerald-500"
                      compactThreshold={1000000}
                    />
                  </td>
                </tr>
              ))}
              {filteredReceivables.length === 0 && (
                <tr>
                  <td colSpan={3} className="px-8 py-12 text-center">
                    <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest">
                      {searchContract ? 'Nenhum recebimento encontrado' : 'Digite o número do contrato para buscar'}
                    </p>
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

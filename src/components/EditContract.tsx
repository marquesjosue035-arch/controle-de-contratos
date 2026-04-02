import React, { useState } from 'react';
import { Edit3, Search, FileText, Save, Trash2, AlertTriangle } from 'lucide-react';
import { formatCurrency, cn } from '../lib/utils';

export function EditContract() {
  const [searchContract, setSearchContract] = useState('');
  const [formData, setFormData] = useState({
    abertura: '2024-04-01',
    primeiraParcela: '2024-04-15',
    valorContrato: 45000,
    comissionamento: 10,
    divididaEm: 48,
    comissaoFixa: 0,
    entrada: 5000,
    saldo: 40000,
    funcao: 'CONSULTOR',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="p-6 lg:p-10 space-y-10 bg-bg-main min-h-screen">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-brand rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(255,193,7,0.2)]">
            <Edit3 className="text-black w-6 h-6" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-white tracking-tighter uppercase">EDITAR CONTRATO</h1>
            <p className="text-gray-500 font-bold text-[10px] uppercase tracking-[0.2em]">Ajuste de Dados & Manutenção de Registros</p>
          </div>
        </div>
        <div className="relative group min-w-[350px]">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 w-4 h-4 group-focus-within:text-brand transition-colors" />
          <input 
            type="text" 
            placeholder="Nº Contrato/Cota para Editar..." 
            value={searchContract}
            onChange={(e) => setSearchContract(e.target.value)}
            className="w-full bg-bg-card border border-border-subtle rounded-xl py-4 pl-12 pr-4 text-white placeholder:text-gray-700 focus:outline-none focus:border-brand/50 transition-all text-sm font-bold"
          />
        </div>
      </div>

      {searchContract ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main Edit Form */}
          <div className="lg:col-span-2 card-premium p-8 space-y-8 bg-[#1A1A1A]">
            <div className="flex items-center justify-between border-b border-border-subtle pb-4">
              <h2 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
                <FileText className="w-4 h-4 text-brand" />
                Dados do Contrato: {searchContract}
              </h2>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-emerald-500 rounded-full" />
                <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Ativo</span>
              </div>
            </div>

            <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Abertura do Contrato</label>
                <input 
                  type="date" 
                  name="abertura"
                  value={formData.abertura}
                  onChange={handleInputChange}
                  className="w-full"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Data da 1ª Parcela</label>
                <input 
                  type="date" 
                  name="primeiraParcela"
                  value={formData.primeiraParcela}
                  onChange={handleInputChange}
                  className="w-full"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Valor do Contrato</label>
                <input 
                  type="number" 
                  name="valorContrato"
                  value={formData.valorContrato}
                  onChange={handleInputChange}
                  className="w-full"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">% Comissão</label>
                <input 
                  type="number" 
                  name="comissionamento"
                  value={formData.comissionamento}
                  onChange={handleInputChange}
                  className="w-full"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Dividida em (Vezes)</label>
                <input 
                  type="number" 
                  name="divididaEm"
                  value={formData.divididaEm}
                  onChange={handleInputChange}
                  className="w-full"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Comissão Fixa</label>
                <input 
                  type="number" 
                  name="comissaoFixa"
                  value={formData.comissaoFixa}
                  onChange={handleInputChange}
                  className="w-full"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Entrada</label>
                <input 
                  type="number" 
                  name="entrada"
                  value={formData.entrada}
                  onChange={handleInputChange}
                  className="w-full"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Saldo</label>
                <input 
                  type="number" 
                  name="saldo"
                  value={formData.saldo}
                  onChange={handleInputChange}
                  className="w-full"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Função</label>
                <select 
                  name="funcao"
                  value={formData.funcao}
                  onChange={handleInputChange}
                  className="w-full"
                >
                  <option value="CONSULTOR">CONSULTOR</option>
                  <option value="FECHADOR">FECHADOR</option>
                  <option value="FTB">FTB</option>
                </select>
              </div>
              <div className="md:col-span-2 pt-6 flex gap-4">
                <button 
                  type="button"
                  className="flex-1 bg-brand text-black font-black py-5 rounded-2xl text-xs uppercase tracking-[0.2em] hover:scale-[1.02] active:scale-[0.98] transition-all shadow-[0_10px_30px_rgba(255,193,7,0.2)] flex items-center justify-center gap-3"
                >
                  <Save className="w-4 h-4" />
                  SALVAR ALTERAÇÕES
                </button>
                <button 
                  type="button"
                  className="px-8 bg-bg-main border border-border-subtle text-rose-500 font-black py-5 rounded-2xl text-xs uppercase tracking-[0.2em] hover:bg-rose-500/10 transition-all flex items-center justify-center gap-3"
                >
                  <Trash2 className="w-4 h-4" />
                  CANCELAR CONTRATO
                </button>
              </div>
            </form>
          </div>

          {/* Side Info */}
          <div className="space-y-8">
            <div className="card-premium p-8 bg-[#1A1A1A] border-brand/20">
              <h3 className="text-xs font-black text-white uppercase tracking-widest mb-6">Resumo Financeiro</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Valor Total</span>
                  <span className="text-sm font-black text-white">{formatCurrency(formData.valorContrato)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Total Recebido</span>
                  <span className="text-sm font-black text-emerald-500">{formatCurrency(5000)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Faltante</span>
                  <span className="text-sm font-black text-rose-500">{formatCurrency(40000)}</span>
                </div>
                <div className="pt-4 border-t border-border-subtle">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-black text-brand uppercase tracking-widest">Comissão Estimada</span>
                    <span className="text-lg font-black text-brand">{formatCurrency(formData.valorContrato * (formData.comissionamento / 100))}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-amber-500/5 border border-amber-500/20 p-6 rounded-2xl flex items-start gap-4">
              <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-1" />
              <div>
                <p className="text-[10px] font-black text-amber-500 uppercase tracking-widest">Aviso de Auditoria</p>
                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mt-1 leading-relaxed">
                  Todas as edições são registradas no log de auditoria e impactam o relatório de correção mensal.
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="card-premium p-20 bg-[#1A1A1A] flex flex-col items-center justify-center text-center space-y-6">
          <div className="w-20 h-20 bg-bg-main border border-border-subtle rounded-3xl flex items-center justify-center">
            <Search className="w-10 h-10 text-gray-700" />
          </div>
          <div>
            <h2 className="text-xl font-black text-white uppercase tracking-widest">Aguardando Busca</h2>
            <p className="text-gray-500 text-sm font-bold uppercase tracking-widest mt-2">Digite o número do contrato acima para iniciar a edição</p>
          </div>
        </div>
      )}
    </div>
  );
}

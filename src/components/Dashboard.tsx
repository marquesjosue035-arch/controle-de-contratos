import React, { useState } from 'react';
import { FileText, TrendingUp, Users, AlertTriangle, XCircle, Clock, CheckCircle2, ChevronDown } from 'lucide-react';
import { formatCurrency, cn } from '../lib/utils';
import { Contract, DashboardStats } from '../types';
import { CurrencyDisplay } from './CurrencyDisplay';

export function Dashboard({ user, contracts, onAddContract }: { user?: any; contracts: Contract[]; onAddContract: (c: Contract) => void }) {
  const [formData, setFormData] = useState({
    abertura: new Date().toISOString().split('T')[0],
    primeiraParcela: '',
    numeroContrato: '',
    valorContrato: '',
    comissionamento: '',
    divididaEm: '',
    comissaoFixa: '',
    entrada: '',
    saldo: '',
    funcao: 'CONSULTOR',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleLaunch = () => {
    if (!formData.numeroContrato || !formData.valorContrato) {
      alert('Preencha os campos obrigatórios (Nº Contrato e Valor)');
      return;
    }

    const valor = Number(formData.valorContrato);
    const comissionamento = Number(formData.comissionamento) / 100;
    const comissao = valor * comissionamento + Number(formData.comissaoFixa || 0);

    const newContract: Contract = {
      id: Math.random().toString(36).substr(2, 9),
      abertura: formData.abertura,
      primeiraParcela: formData.primeiraParcela,
      numeroContrato: formData.numeroContrato,
      valorContrato: valor,
      comissionamentoPercent: Number(formData.comissionamento),
      divididaEm: Number(formData.divididaEm),
      comissaoFixa: Number(formData.comissaoFixa),
      entrada: Number(formData.entrada) || 0,
      saldo: Number(formData.saldo) || 0,
      funcao: formData.funcao,
      totalRecebido: 0,
      faltante: valor,
      comissao: comissao,
      status: 'ATIVO',
      createdAt: new Date().toISOString(),
    };

    onAddContract(newContract);
    
    // Reset form
    setFormData({
      abertura: new Date().toISOString().split('T')[0],
      primeiraParcela: '',
      numeroContrato: '',
      valorContrato: '',
      comissionamento: '',
      divididaEm: '',
      comissaoFixa: '',
      entrada: '',
      saldo: '',
      funcao: 'CONSULTOR',
    });
  };

  // Calculate real stats
  const stats: DashboardStats = {
    mesAno: new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric' }).format(new Date()),
    totalVendido: contracts.reduce((acc, c) => acc + c.valorContrato, 0),
    valorVendidoConsultor: contracts.filter(c => c.funcao === 'CONSULTOR').reduce((acc, c) => acc + c.valorContrato, 0),
    contratosTotais: contracts.length,
    emAberto: contracts.filter(c => c.status === 'ATIVO').length,
    inadimplentes: 0, // Logic for this would depend on payment dates
    cancelamentos: contracts.filter(c => c.status === 'CANCELADO').length,
    aguardandoPrimeiroPagamento: contracts.filter(c => c.totalRecebido === 0).length,
  };

  return (
    <div className="p-6 lg:p-10 space-y-10 bg-bg-main min-h-screen">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <div className="w-12 h-12 bg-brand rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(255,193,7,0.2)]">
          <FileText className="text-black w-6 h-6" />
        </div>
        <div>
          <h1 className="text-3xl font-black text-white tracking-tighter uppercase">
            CADASTRO DE CONTRATO
          </h1>
          <p className="text-gray-400 font-medium text-sm mt-1 leading-relaxed">
            Seja bem-vindo, <span className="text-brand font-black">{user?.name || 'Consultor'}</span>, <span className="text-gray-300">ao seu controle de vendas</span>
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Left Side: Form */}
        <div className="card-premium p-8 space-y-8 bg-[#1A1A1A]">
          <div className="flex items-center justify-between border-b border-border-subtle pb-4">
            <h2 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
              <FileText className="w-4 h-4 text-brand" />
              Lançar Novo Contrato
            </h2>
            <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Último lançamento: CTR-2024-155</span>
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
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Nº do Contrato/Cota</label>
              <input 
                type="text" 
                name="numeroContrato"
                placeholder="Ex: CTR-001"
                value={formData.numeroContrato}
                onChange={handleInputChange}
                className="w-full"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Valor do Contrato</label>
              <input 
                type="number" 
                name="valorContrato"
                placeholder="R$ 0,00"
                value={formData.valorContrato}
                onChange={handleInputChange}
                className="w-full"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">% Comissionamento</label>
              <input 
                type="number" 
                name="comissionamento"
                placeholder="0%"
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
                placeholder="12x"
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
                placeholder="R$ 0,00"
                value={formData.comissaoFixa}
                onChange={handleInputChange}
                className="w-full"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Entrada</label>
              <input 
                type="text" 
                name="entrada"
                placeholder="Ex: Pix, Crédito"
                value={formData.entrada}
                onChange={handleInputChange}
                className="w-full"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Saldo</label>
              <input 
                type="text" 
                name="saldo"
                placeholder="Ex: Boleto, Recorrente"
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
            <div className="md:col-span-2 pt-4">
              <button 
                type="button"
                onClick={handleLaunch}
                className="w-full bg-brand text-black font-black py-5 rounded-2xl text-xs uppercase tracking-[0.2em] hover:scale-[1.02] active:scale-[0.98] transition-all shadow-[0_10px_30px_rgba(255,193,7,0.2)]"
              >
                LANÇAR CONTRATO
              </button>
            </div>
          </form>
        </div>

        {/* Right Side: Summary */}
        <div className="space-y-8">
          <div className="card-premium p-8 bg-[#1A1A1A]">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-brand" />
                Resumo de Vendas
              </h2>
              <div className="flex items-center gap-3">
                <div className="bg-bg-main border border-border-subtle px-4 py-2 rounded-xl flex items-center gap-2 cursor-pointer hover:border-brand/30 transition-all">
                  <span className="text-[10px] font-black text-white uppercase tracking-widest">{stats.mesAno}</span>
                  <ChevronDown className="w-3 h-3 text-brand" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="bg-bg-main p-6 rounded-2xl border border-border-subtle flex flex-col items-center justify-center min-h-[140px]">
                <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-3">Total Vendido</p>
                <CurrencyDisplay 
                  value={stats.totalVendido} 
                  labelClassName="text-white"
                />
              </div>
              <div className="bg-bg-main p-6 rounded-2xl border border-border-subtle flex flex-col items-center justify-center min-h-[140px]">
                <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-3">Valor Vendido (Consultor)</p>
                <CurrencyDisplay 
                  value={stats.valorVendidoConsultor} 
                  labelClassName="text-brand"
                />
              </div>
            </div>

            <div className="space-y-4">
              <IndicatorItem label="Contratos Totais" value={stats.contratosTotais} icon={FileText} color="text-white" />
              <IndicatorItem label="Em Aberto" value={stats.emAberto} icon={CheckCircle2} color="text-emerald-500" />
              <IndicatorItem label="Inadimplentes" value={stats.inadimplentes} icon={AlertTriangle} color="text-brand" />
              <IndicatorItem label="Cancelamentos" value={stats.cancelamentos} icon={XCircle} color="text-rose-500" />
              <IndicatorItem label="Aguardando 1º Pagamento" value={stats.aguardandoPrimeiroPagamento} icon={Clock} color="text-blue-500" />
            </div>
          </div>

          <div className="card-premium p-8 bg-[#1A1A1A] border-brand/20">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-brand/10 rounded-2xl flex items-center justify-center border border-brand/20">
                <Users className="text-brand w-6 h-6" />
              </div>
              <div>
                <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Consultor Logado</p>
                <p className="text-lg font-black text-white uppercase tracking-tight">Marques Josué</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function IndicatorItem({ label, value, icon: Icon, color }: any) {
  return (
    <div className="flex items-center justify-between p-4 bg-bg-main rounded-2xl border border-border-subtle group hover:border-brand/20 transition-all">
      <div className="flex items-center gap-4">
        <div className={cn("p-2 rounded-lg bg-bg-card border border-border-subtle group-hover:scale-110 transition-transform", color)}>
          <Icon className="w-4 h-4" />
        </div>
        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{label}</span>
      </div>
      <span className={cn("text-lg font-black tracking-tighter", color)}>{value}</span>
    </div>
  );
}

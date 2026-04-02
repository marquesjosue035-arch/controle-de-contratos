export type ContractStatus = 'ATIVO' | 'QUITADO' | 'CANCELADO';

export interface Contract {
  id: string;
  abertura: string; // Data de abertura
  primeiraParcela: string; // Data da 1ª parcela
  numeroContrato: string; // Nº do contrato/cota
  valorContrato: number;
  comissionamentoPercent: number; // % de comissionamento
  divididaEm: number; // Dividida em quantas vezes
  comissaoFixa: number;
  entrada: number;
  saldo: number;
  funcao: string; // CONSULTOR
  totalRecebido: number;
  faltante: number;
  comissao: number;
  status: ContractStatus;
  createdAt: string;
}

export interface Receivable {
  id: string;
  numeroContrato: string;
  data: string;
  valor: number;
}

export interface DashboardStats {
  mesAno: string;
  totalVendido: number;
  valorVendidoConsultor: number;
  contratosTotais: number;
  emAberto: number;
  inadimplentes: number;
  cancelamentos: number;
  aguardandoPrimeiroPagamento: number;
}

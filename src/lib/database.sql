-- SQL Script for Supabase / PostgreSQL

-- Table: contratos
CREATE TABLE contratos (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  abertura DATE NOT NULL,
  primeira_parcela DATE NOT NULL,
  numero_contrato TEXT UNIQUE NOT NULL,
  valor_contrato NUMERIC(15, 2) NOT NULL,
  comissionamento_percent NUMERIC(5, 2) NOT NULL,
  dividida_em INTEGER NOT NULL,
  comissao_fixa NUMERIC(15, 2) DEFAULT 0,
  entrada NUMERIC(15, 2) NOT NULL,
  saldo NUMERIC(15, 2) NOT NULL,
  funcao TEXT DEFAULT 'CONSULTOR',
  total_recebido NUMERIC(15, 2) DEFAULT 0,
  faltante NUMERIC(15, 2) DEFAULT 0,
  comissao NUMERIC(15, 2) DEFAULT 0,
  status TEXT CHECK (status IN ('ATIVO', 'QUITADO', 'CANCELADO')) DEFAULT 'ATIVO',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Table: recebimentos
CREATE TABLE recebimentos (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  numero_contrato TEXT REFERENCES contratos(numero_contrato) ON DELETE CASCADE,
  data DATE NOT NULL,
  valor NUMERIC(15, 2) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Table: contratos_cancelados (Historical or specific view)
CREATE TABLE contratos_cancelados (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  numero_contrato TEXT REFERENCES contratos(numero_contrato),
  data_cancelamento DATE DEFAULT now(),
  motivo TEXT
);

-- Table: contratos_quitados (Historical or specific view)
CREATE TABLE contratos_quitados (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  numero_contrato TEXT REFERENCES contratos(numero_contrato),
  data_quitacao DATE DEFAULT now()
);

-- Function to update contract totals automatically
CREATE OR REPLACE FUNCTION update_contract_totals()
RETURNS TRIGGER AS $$
BEGIN
  -- Update total_recebido
  UPDATE contratos
  SET 
    total_recebido = (SELECT COALESCE(SUM(valor), 0) FROM recebimentos WHERE numero_contrato = NEW.numero_contrato),
    faltante = valor_contrato - (SELECT COALESCE(SUM(valor), 0) FROM recebimentos WHERE numero_contrato = NEW.numero_contrato),
    comissao = (valor_contrato * (comissionamento_percent / 100)) + comissao_fixa
  WHERE numero_contrato = NEW.numero_contrato;

  -- Update status to QUITADO if total_recebido >= valor_contrato
  UPDATE contratos
  SET status = 'QUITADO'
  WHERE numero_contrato = NEW.numero_contrato AND total_recebido >= valor_contrato AND status != 'CANCELADO';

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger for recebimentos
CREATE TRIGGER trg_update_contract_totals
AFTER INSERT OR UPDATE OR DELETE ON recebimentos
FOR EACH ROW EXECUTE FUNCTION update_contract_totals();

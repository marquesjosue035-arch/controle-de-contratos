import React, { useState } from 'react';
import { BarChart3, LogIn, Mail, Lock, ShieldCheck, UserPlus, ArrowRight, User } from 'lucide-react';

interface LoginProps {
  onLogin: (user: any) => void;
}

type AuthMode = 'login' | 'signup';

export function Login({ onLogin }: LoginProps) {
  const [mode, setMode] = useState<AuthMode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nickname, setNickname] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'login') {
      // Simulate login for demo
      onLogin({
        id: 'demo-user',
        email,
        name: 'Consultor Premium',
      });
    } else if (mode === 'signup') {
      if (!nickname.trim()) return;
      // Simulate registration and login
      onLogin({
        id: 'new-user-' + Date.now(),
        email,
        name: nickname,
      });
    }
  };

  if (mode as string === 'nickname') {
    return null; // This mode is now handled in the main form
  }

  return (
    <div className="min-h-screen bg-bg-main flex items-center justify-center p-6 font-sans">
      <div className="max-w-md w-full">
        {/* Logo Section */}
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-brand rounded-[2.5rem] flex items-center justify-center mx-auto mb-6 shadow-[0_0_50px_rgba(255,215,0,0.2)] rotate-12">
            <BarChart3 className="text-black w-10 h-10 -rotate-12" />
          </div>
          <h1 className="text-4xl font-black text-white tracking-tighter mb-2 uppercase">
            CADASTRO DE <span className="text-brand">CONTRATO</span>
          </h1>
          <p className="text-gray-500 font-medium tracking-wide uppercase">PREMIUM SALES INTELLIGENCE</p>
        </div>

        {/* Form Card */}
        <div className="bg-bg-card border border-border-subtle rounded-[2.5rem] p-10 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            {mode === 'signup' && (
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] ml-1">Como quer ser chamado?</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 w-5 h-5" />
                  <input
                    type="text"
                    required
                    value={nickname}
                    onChange={(e) => setNickname(e.target.value)}
                    placeholder="Seu nome ou apelido"
                    className="w-full bg-bg-main border border-border-subtle rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-gray-700 focus:outline-none focus:border-brand/50 transition-all font-medium"
                  />
                </div>
              </div>
            )}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] ml-1">Email Corporativo</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 w-5 h-5" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu@email.com"
                  className="w-full bg-bg-main border border-border-subtle rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-gray-700 focus:outline-none focus:border-brand/50 transition-all font-medium"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] ml-1">Senha de Acesso</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 w-5 h-5" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-bg-main border border-border-subtle rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-gray-700 focus:outline-none focus:border-brand/50 transition-all font-medium"
                />
              </div>
            </div>

            <button type="submit" className="btn-primary w-full py-5 text-lg shadow-[0_10px_30px_rgba(255,215,0,0.15)]">
              {mode === 'login' ? 'ACESSAR PLATAFORMA' : 'CRIAR MINHA CONTA'}
              {mode === 'login' ? <LogIn className="w-5 h-5" /> : <UserPlus className="w-5 h-5" />}
            </button>
          </form>

          <div className="mt-8 flex flex-col gap-4 items-center">
            {mode === 'login' ? (
              <>
                <button className="text-xs font-bold text-gray-500 hover:text-brand transition-colors uppercase tracking-widest">
                  Esqueceu sua senha?
                </button>
                <button 
                  onClick={() => setMode('signup')}
                  className="text-xs font-black text-brand hover:underline transition-all uppercase tracking-widest"
                >
                  Criar nova conta
                </button>
              </>
            ) : (
              <button 
                onClick={() => setMode('login')}
                className="text-xs font-black text-brand hover:underline transition-all uppercase tracking-widest"
              >
                Já tenho uma conta
              </button>
            )}
            <div className="flex items-center gap-2 text-[10px] font-black text-gray-700 uppercase tracking-widest mt-2">
              <ShieldCheck className="w-4 h-4" />
              Ambiente Seguro & Criptografado
            </div>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center mt-12 text-gray-600 text-xs font-medium uppercase">
          © 2026 Controle de Vendas. Todos os direitos reservados.
        </p>
      </div>
    </div>
  );
}

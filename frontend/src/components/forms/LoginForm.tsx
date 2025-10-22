import { useForm } from 'react-hook-form';
import { Button } from '../ui/Button';
import { Building2, Mail, Lock, ArrowRight } from 'lucide-react';

interface LoginFormData {
  email: string;
  senha: string;
}

interface LoginFormProps {
  onSubmit: (data: LoginFormData) => void;
  loading?: boolean;
}

export function LoginForm({ onSubmit, loading }: LoginFormProps) {
  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormData>();

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 p-12 flex-col justify-between">
        <div>
          <div className="flex items-center gap-3 text-white">
            <img src="/logo.png" alt="SEF Logo" className="w-12 h-12 object-contain" onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.nextElementSibling?.classList.remove('hidden'); }} />
            <Building2 size={40} className="hidden" />
            <div>
              <h1 className="text-3xl font-bold">SEF</h1>
              <p className="text-blue-200 text-sm">Sistema de Endereços Fiscais</p>
            </div>
          </div>
        </div>
        
        <div className="space-y-6 text-white">
          <h2 className="text-4xl font-bold leading-tight">
            Gerencie endereços fiscais de forma simples e eficiente
          </h2>
          <p className="text-blue-100 text-lg">
            Plataforma completa para gestão de endereços comerciais, contratos e correspondências.
          </p>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center">
                <span className="text-sm font-bold">✓</span>
              </div>
              <span>Contratos digitais com assinatura eletrônica</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center">
                <span className="text-sm font-bold">✓</span>
              </div>
              <span>Gestão de correspondências em tempo real</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center">
                <span className="text-sm font-bold">✓</span>
              </div>
              <span>Controle financeiro integrado</span>
            </div>
          </div>
        </div>

        <div className="text-blue-200 text-sm">
          © 2024 SEF. Todos os direitos reservados.
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-gray-50">
        <div className="max-w-md w-full">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center justify-center gap-2 mb-8">
            <img src="/logo.png" alt="SEF Logo" className="w-10 h-10 object-contain" onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.nextElementSibling?.classList.remove('hidden'); }} />
            <Building2 size={32} className="text-blue-600 hidden" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">SEF</h1>
              <p className="text-gray-600 text-xs">Sistema de Endereços Fiscais</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Bem-vindo de volta
              </h2>
              <p className="text-gray-600">
                Entre com suas credenciais para acessar o sistema
              </p>
            </div>

            <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    {...register('email', { required: 'Email é obrigatório' })}
                    type="email"
                    placeholder="seu@email.com"
                    className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  />
                </div>
                {errors.email && (
                  <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Senha
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    {...register('senha', { required: 'Senha é obrigatória' })}
                    type="password"
                    placeholder="••••••••"
                    className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  />
                </div>
                {errors.senha && (
                  <p className="mt-1 text-sm text-red-600">{errors.senha.message}</p>
                )}
              </div>

              <Button 
                type="submit" 
                className="w-full h-12 text-base font-semibold flex items-center justify-center gap-2" 
                disabled={loading}
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Entrando...
                  </>
                ) : (
                  <>
                    Entrar
                    <ArrowRight size={20} />
                  </>
                )}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                Credenciais padrão: <span className="font-medium">admin@sef.com</span>
              </p>
            </div>
          </div>

          <p className="mt-8 text-center text-sm text-gray-600">
            Problemas para acessar? Entre em contato com o suporte
          </p>
        </div>
      </div>
    </div>
  );
}
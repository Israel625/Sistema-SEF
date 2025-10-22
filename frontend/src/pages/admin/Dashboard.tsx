import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { financeiroApi } from '../../api/financeiro';
import { RelatorioFinanceiro } from '../../@types/financeiro';
import { UserPlus, MapPin, FileBarChart } from 'lucide-react';

export function AdminDashboard() {
  const navigate = useNavigate();
  const [relatorio, setRelatorio] = useState<RelatorioFinanceiro | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRelatorio();
  }, []);

  const loadRelatorio = async () => {
    try {
      const response = await financeiroApi.getRelatorio();
      setRelatorio(response.data);
    } catch (error) {
      console.error('Erro ao carregar relatório:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="p-6">Carregando...</div>;

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard Administrativo</h1>
        <p className="text-gray-600">Visão geral do sistema</p>
      </div>

      {relatorio && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-sm font-medium text-gray-500">Receita Total</h3>
            <p className="text-2xl font-bold text-green-600">R$ {relatorio.receitaTotal.toLocaleString()}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-sm font-medium text-gray-500">Receita do Mês</h3>
            <p className="text-2xl font-bold text-blue-600">R$ {relatorio.receitaMes.toLocaleString()}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-sm font-medium text-gray-500">Faturas Pendentes</h3>
            <p className="text-2xl font-bold text-yellow-600">{relatorio.faturasPendentes}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-sm font-medium text-gray-500">Inadimplência</h3>
            <p className="text-2xl font-bold text-red-600">R$ {relatorio.inadimplencia.toLocaleString()}</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold mb-4">Ações Rápidas</h2>
          <div className="space-y-3">
            <Button className="w-full justify-start" onClick={() => navigate('/admin/clientes')}>
              <UserPlus size={16} className="mr-2" />
              Novo Cliente
            </Button>
            <Button variant="outline" className="w-full justify-start" onClick={() => navigate('/admin/enderecos')}>
              <MapPin size={16} className="mr-2" />
              Cadastrar Endereço
            </Button>
            <Button variant="outline" className="w-full justify-start" onClick={() => navigate('/admin/financeiro')}>
              <FileBarChart size={16} className="mr-2" />
              Gerar Relatório
            </Button>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold mb-4">Correspondências Recentes</h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center py-2 border-b">
              <span className="text-sm">Empresa ABC Ltda</span>
              <span className="text-xs text-gray-500">Hoje</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b">
              <span className="text-sm">XYZ Comércio</span>
              <span className="text-xs text-gray-500">Ontem</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
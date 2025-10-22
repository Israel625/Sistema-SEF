import { useEffect, useState } from 'react';
import { financeiroApi } from '../../api/financeiro';
import { Fatura, RelatorioFinanceiro } from '../../@types/financeiro';
import { Button } from '../../components/ui/Button';
import { RefreshCw, Download } from 'lucide-react';

export function AdminFinanceiro() {
  const [faturas, setFaturas] = useState<Fatura[]>([]);
  const [relatorio, setRelatorio] = useState<RelatorioFinanceiro | null>(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<'dashboard' | 'faturas'>('dashboard');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [faturasRes, relatorioRes] = await Promise.all([
        financeiroApi.getFaturas(),
        financeiroApi.getRelatorio()
      ]);
      setFaturas(faturasRes.data);
      setRelatorio(relatorioRes.data);
    } catch (error) {
      console.error('Erro ao carregar dados financeiros:', error);
    } finally {
      setLoading(false);
    }
  };

  const marcarPaga = async (id: string) => {
    try {
      await financeiroApi.marcarPaga(id);
      loadData();
    } catch (error) {
      console.error('Erro ao marcar fatura como paga:', error);
    }
  };

  const gerarRecorrentes = async () => {
    try {
      await financeiroApi.gerarRecorrentes();
      loadData();
    } catch (error) {
      console.error('Erro ao gerar faturas recorrentes:', error);
    }
  };

  if (loading) return <div className="p-6">Carregando...</div>;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Gestão Financeira</h1>
        <div className="flex gap-2">
          <Button 
            variant={tab === 'dashboard' ? 'primary' : 'outline'}
            onClick={() => setTab('dashboard')}
          >
            Dashboard
          </Button>
          <Button 
            variant={tab === 'faturas' ? 'primary' : 'outline'}
            onClick={() => setTab('faturas')}
          >
            Faturas
          </Button>
        </div>
      </div>

      {tab === 'dashboard' && relatorio && (
        <div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-sm font-medium text-gray-500">Receita Total</h3>
              <p className="text-2xl font-bold text-green-600">
                R$ {relatorio.receitaTotal.toLocaleString()}
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-sm font-medium text-gray-500">Receita do Mês</h3>
              <p className="text-2xl font-bold text-blue-600">
                R$ {relatorio.receitaMes.toLocaleString()}
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-sm font-medium text-gray-500">Faturas Pendentes</h3>
              <p className="text-2xl font-bold text-yellow-600">{relatorio.faturasPendentes}</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-sm font-medium text-gray-500">Faturas Pagas</h3>
              <p className="text-2xl font-bold text-green-600">{relatorio.faturasPagas}</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-sm font-medium text-gray-500">Inadimplência</h3>
              <p className="text-2xl font-bold text-red-600">
                R$ {relatorio.inadimplencia.toLocaleString()}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">Ações Rápidas</h2>
            </div>
            <div className="flex gap-4">
              <Button onClick={gerarRecorrentes}>
                <RefreshCw size={16} className="mr-2" />
                Gerar Faturas Recorrentes
              </Button>
              <Button variant="outline">
                <Download size={16} className="mr-2" />
                Exportar Relatório
              </Button>
            </div>
          </div>
        </div>
      )}

      {tab === 'faturas' && (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold">Todas as Faturas</h2>
          </div>
          <table className="min-w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Número</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Cliente</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Valor</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Vencimento</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {faturas.map((fatura) => (
                <tr key={fatura.id}>
                  <td className="px-6 py-4 font-medium">{fatura.numero}</td>
                  <td className="px-6 py-4">
                    <div>
                      <div className="font-medium">{fatura.contrato?.cliente.razaoSocial}</div>
                      <div className="text-sm text-gray-500">{fatura.contrato?.cliente.cnpj}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm">R$ {fatura.valor.toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm">
                    {new Date(fatura.vencimento).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      fatura.status === 'PAGA' ? 'bg-green-100 text-green-800' :
                      fatura.status === 'PENDENTE' ? 'bg-yellow-100 text-yellow-800' :
                      fatura.status === 'VENCIDA' ? 'bg-red-100 text-red-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {fatura.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {fatura.status !== 'PAGA' && (
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => marcarPaga(fatura.id)}
                      >
                        Marcar Paga
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
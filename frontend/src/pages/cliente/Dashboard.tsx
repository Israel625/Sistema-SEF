import { useEffect, useState } from 'react';
import { contratosApi } from '../../api/contratos';
import { correspondenciasApi } from '../../api/correspondencias';
import { PDFDownloadButton } from '../../components/ui/PDFDownloadButton';
import { FileText, MapPin, DollarSign } from 'lucide-react';

export function ClienteDashboard() {
  const [contratos, setContratos] = useState<any[]>([]);
  const [correspondencias, setCorrespondencias] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [contratosRes, correspRes] = await Promise.all([
        contratosApi.getAll(),
        correspondenciasApi.getAll()
      ]);
      setContratos(contratosRes.data);
      setCorrespondencias(correspRes.data.slice(0, 5));
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="p-6">Carregando...</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Portal do Cliente</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center gap-3">
              <FileText className="text-blue-600" size={32} />
              <div>
                <p className="text-sm text-gray-500">Contratos Ativos</p>
                <p className="text-2xl font-bold">{contratos.filter(c => c.status === 'ATIVO').length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center gap-3">
              <MapPin className="text-green-600" size={32} />
              <div>
                <p className="text-sm text-gray-500">Endereços</p>
                <p className="text-2xl font-bold">{contratos.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center gap-3">
              <DollarSign className="text-yellow-600" size={32} />
              <div>
                <p className="text-sm text-gray-500">Valor Total/Mês</p>
                <p className="text-2xl font-bold">R$ {contratos.reduce((sum, c) => sum + Number(c.valorMensal), 0).toFixed(2)}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow mb-6">
          <div className="p-6 border-b">
            <h2 className="text-xl font-semibold">Meus Contratos</h2>
          </div>
          <div className="divide-y">
            {contratos.map((contrato) => (
              <div key={contrato.id} className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-semibold text-lg">{contrato.numeroContrato}</h3>
                    <p className="text-gray-600">{contrato.endereco?.logradouro}, {contrato.endereco?.numero}</p>
                    <p className="text-sm text-gray-500">{contrato.endereco?.cidade}/{contrato.endereco?.uf}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm ${
                    contrato.status === 'ATIVO' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                  }`}>
                    {contrato.status}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div>
                    <p className="text-sm text-gray-500">Plano</p>
                    <p className="font-medium">{contrato.plano}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Valor Mensal</p>
                    <p className="font-medium">R$ {Number(contrato.valorMensal).toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Vigência</p>
                    <p className="font-medium">{new Date(contrato.dataInicio).toLocaleDateString()} - {new Date(contrato.dataFim).toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <PDFDownloadButton contratoId={contrato.id} tipo="contrato" label="Baixar Contrato" />
                  <PDFDownloadButton contratoId={contrato.id} tipo="comprovante" label="Baixar Comprovante" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b">
            <h2 className="text-xl font-semibold">Correspondências Recentes</h2>
          </div>
          <div className="p-6">
            {correspondencias.length === 0 ? (
              <p className="text-gray-500">Nenhuma correspondência encontrada</p>
            ) : (
              <div className="space-y-4">
                {correspondencias.map((correspondencia) => (
                  <div key={correspondencia.id} className="flex justify-between items-center py-3 border-b">
                    <div>
                      <p className="font-medium">{correspondencia.remetente}</p>
                      <p className="text-sm text-gray-500">
                        {new Date(correspondencia.dataRecebimento).toLocaleDateString()}
                      </p>
                    </div>
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      correspondencia.retirada ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {correspondencia.retirada ? 'Retirada' : 'Pendente'}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
import { useEffect, useState } from 'react';
import { contratosApi } from '../../api/contratos';
import { Contrato } from '../../@types/contratos';
import { Button } from '../../components/ui/Button';
import { PDFDownloadButton } from '../../components/ui/PDFDownloadButton';
import { ContratoForm } from '../../components/forms/ContratoForm';
import { Toast } from '../../components/ui/Toast';
import { useToast } from '../../hooks/global/useToast';
import { Plus, X } from 'lucide-react';

export function AdminContratos() {
  const [contratos, setContratos] = useState<Contrato[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const { toast, showToast, hideToast } = useToast();

  useEffect(() => {
    loadContratos();
  }, []);

  const loadContratos = async () => {
    try {
      const response = await contratosApi.getAll();
      setContratos(response.data);
    } catch (error) {
      console.error('Erro ao carregar contratos:', error);
      showToast('Erro ao carregar contratos', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (data: any) => {
    try {
      setFormLoading(true);
      await contratosApi.create(data);
      showToast('Contrato criado com sucesso!', 'success');
      setShowForm(false);
      loadContratos();
    } catch (error) {
      console.error('Erro ao criar contrato:', error);
      showToast('Erro ao criar contrato', 'error');
    } finally {
      setFormLoading(false);
    }
  };

  if (loading) return <div className="p-6">Carregando...</div>;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Contratos</h1>
        <Button onClick={() => setShowForm(!showForm)}>
          {showForm ? (
            <><X size={16} className="mr-2" />Cancelar</>
          ) : (
            <><Plus size={16} className="mr-2" />Novo Contrato</>
          )}
        </Button>
      </div>

      {showForm && (
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-lg font-semibold mb-4">Novo Contrato</h2>
          <ContratoForm onSubmit={handleSubmit} loading={formLoading} />
        </div>
      )}

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Número</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Cliente</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Plano</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Valor</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {contratos.map((contrato) => (
              <tr key={contrato.id}>
                <td className="px-6 py-4 font-medium">{contrato.numeroContrato}</td>
                <td className="px-6 py-4">{(contrato as any).cliente?.razaoSocial || 'N/A'}</td>
                <td className="px-6 py-4 text-sm">{contrato.plano}</td>
                <td className="px-6 py-4 text-sm">R$ {Number(contrato.valorMensal).toFixed(2)}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    contrato.status === 'ATIVO' ? 'bg-green-100 text-green-800' :
                    contrato.status === 'RASCUNHO' ? 'bg-yellow-100 text-yellow-800' :
                    contrato.status === 'CANCELADO' ? 'bg-red-100 text-red-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {contrato.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <PDFDownloadButton contratoId={contrato.id} tipo="contrato" label="Contrato" />
                    <PDFDownloadButton contratoId={contrato.id} tipo="comprovante" label="Comprovante" />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
          </table>
        </div>
      </div>
      {toast.show && <Toast message={toast.message} type={toast.type} onClose={hideToast} />}
    </div>
  );
}
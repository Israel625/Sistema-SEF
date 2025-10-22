import { useEffect, useState } from 'react';
import { enderecosApi } from '../../api/enderecos';
import { EnderecoFiscal } from '../../@types/enderecos';
import { Button } from '../../components/ui/Button';
import { EnderecoForm } from '../../components/forms/EnderecoForm';
import { Plus, X } from 'lucide-react';
import { Toast } from '../../components/ui/Toast';
import { useToast } from '../../hooks/global/useToast';

export function AdminEnderecos() {
  const [enderecos, setEnderecos] = useState<EnderecoFiscal[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const { toast, showToast, hideToast } = useToast();

  useEffect(() => {
    loadEnderecos();
  }, []);

  const loadEnderecos = async () => {
    try {
      const response = await enderecosApi.getAll();
      setEnderecos(response.data);
    } catch (error) {
      console.error('Erro ao carregar endereços:', error);
      showToast('Erro ao carregar endereços', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (data: any) => {
    try {
      setFormLoading(true);
      await enderecosApi.create(data);
      showToast('Endereço criado com sucesso!', 'success');
      setShowForm(false);
      loadEnderecos();
    } catch (error) {
      console.error('Erro ao criar endereço:', error);
      showToast('Erro ao criar endereço', 'error');
    } finally {
      setFormLoading(false);
    }
  };

  if (loading) return <div className="p-6">Carregando...</div>;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Endereços Fiscais</h1>
        <Button onClick={() => setShowForm(!showForm)}>
          {showForm ? (
            <><X size={16} className="mr-2" />Cancelar</>
          ) : (
            <><Plus size={16} className="mr-2" />Novo Endereço</>
          )}
        </Button>
      </div>

      {showForm && (
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-lg font-semibold mb-4">Novo Endereço</h2>
          <EnderecoForm onSubmit={handleSubmit} loading={formLoading} />
        </div>
      )}

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Endereço</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Cidade</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Capacidade</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Valor</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {enderecos.map((endereco) => (
              <tr key={endereco.id}>
                <td className="px-6 py-4">
                  <div>
                    <div className="font-medium">{endereco.logradouro}, {endereco.numero}</div>
                    <div className="text-sm text-gray-500">{endereco.bairro}</div>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm">{endereco.cidade}/{endereco.uf}</td>
                <td className="px-6 py-4 text-sm">{endereco.capacidadeAtual}/{endereco.capacidadeMaxima}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    endereco.status === 'DISPONIVEL' ? 'bg-green-100 text-green-800' :
                    endereco.status === 'EM_USO' ? 'bg-blue-100 text-blue-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {endereco.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm">R$ {Number(endereco.valorMensal).toFixed(2)}</td>
                <td className="px-6 py-4">
                  <Button variant="outline" size="sm">Editar</Button>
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
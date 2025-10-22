import { useEffect, useState } from 'react';
import { clientesApi } from '../../api/clientes';
import { Cliente } from '../../@types/clientes';
import { Button } from '../../components/ui/Button';
import { ClienteForm } from '../../components/forms/ClienteForm';
import { Plus, X, Eye } from 'lucide-react';
import { Toast } from '../../components/ui/Toast';
import { useToast } from '../../hooks/global/useToast';

interface ClienteFormData {
  razaoSocial: string;
  nomeFantasia?: string;
  cnpj: string;
  inscricaoEstadual?: string;
  representanteLegal: { nome: string; cpf: string; rg: string };
  contatos: { email: string; telefone: string; whatsapp?: string };
}

export function AdminClientes() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const { toast, showToast, hideToast } = useToast();

  useEffect(() => {
    loadClientes();
  }, []);

  const loadClientes = async () => {
    try {
      const response = await clientesApi.getAll();
      setClientes(response.data);
    } catch (error) {
      console.error('Erro ao carregar clientes:', error);
      showToast('Erro ao carregar clientes', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (data: ClienteFormData) => {
    try {
      setFormLoading(true);
      await clientesApi.create(data);
      showToast('Cliente criado com sucesso!', 'success');
      setShowForm(false);
      loadClientes();
    } catch (error) {
      console.error('Erro ao criar cliente:', error);
      showToast('Erro ao criar cliente', 'error');
    } finally {
      setFormLoading(false);
    }
  };

  if (loading) return <div className="p-6">Carregando...</div>;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Clientes</h1>
        <Button onClick={() => setShowForm(!showForm)}>
          {showForm ? (
            <><X size={16} className="mr-2" />Cancelar</>
          ) : (
            <><Plus size={16} className="mr-2" />Novo Cliente</>
          )}
        </Button>
      </div>

      {showForm && (
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-lg font-semibold mb-4">Novo Cliente</h2>
          <ClienteForm onSubmit={handleSubmit} loading={formLoading} />
        </div>
      )}

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Empresa</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">CNPJ</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Representante</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {clientes.map((cliente) => (
              <tr key={cliente.id}>
                <td className="px-6 py-4">
                  <div>
                    <div className="font-medium">{cliente.razaoSocial}</div>
                    {cliente.nomeFantasia && (
                      <div className="text-sm text-gray-500">{cliente.nomeFantasia}</div>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4 text-sm">{cliente.cnpj}</td>
                <td className="px-6 py-4">
                  <div>
                    <div className="text-sm font-medium">{cliente.representanteLegal.nome}</div>
                    <div className="text-sm text-gray-500">{cliente.contatos.email}</div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    cliente.status === 'ATIVO' ? 'bg-green-100 text-green-800' :
                    cliente.status === 'PENDENTE' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {cliente.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <Button variant="outline" size="sm">
                    <Eye size={14} className="mr-1" />Ver
                  </Button>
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
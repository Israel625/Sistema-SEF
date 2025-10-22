import { useEffect, useState } from 'react';
import { correspondenciasApi } from '../../api/correspondencias';
import { Correspondencia } from '../../@types/correspondencias';
import { Button } from '../../components/ui/Button';

export function AdminCorrespondencias() {
  const [correspondencias, setCorrespondencias] = useState<Correspondencia[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCorrespondencias();
  }, []);

  const loadCorrespondencias = async () => {
    try {
      const response = await correspondenciasApi.getAll();
      setCorrespondencias(response.data);
    } catch (error) {
      console.error('Erro ao carregar correspondências:', error);
    } finally {
      setLoading(false);
    }
  };

  const marcarRetirada = async (id: string) => {
    try {
      await correspondenciasApi.marcarRetirada(id);
      loadCorrespondencias();
    } catch (error) {
      console.error('Erro ao marcar retirada:', error);
    }
  };

  if (loading) return <div className="p-6">Carregando...</div>;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Correspondências</h1>
        <Button>Nova Correspondência</Button>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Data</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Remetente</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Destinatário</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tipo</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {correspondencias.map((correspondencia) => (
              <tr key={correspondencia.id}>
                <td className="px-6 py-4 text-sm">
                  {new Date(correspondencia.dataRecebimento).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 text-sm">{correspondencia.remetente}</td>
                <td className="px-6 py-4">
                  <div>
                    <div className="font-medium">{correspondencia.destinatario}</div>
                    {correspondencia.contrato && (
                      <div className="text-sm text-gray-500">
                        {correspondencia.contrato.cliente.razaoSocial}
                      </div>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4 text-sm">{correspondencia.tipoDocumento || '-'}</td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    {correspondencia.retirada ? (
                      <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">
                        Retirada
                      </span>
                    ) : (
                      <span className="px-2 py-1 text-xs bg-yellow-100 text-yellow-800 rounded-full">
                        Pendente
                      </span>
                    )}
                    {correspondencia.digitalizada && (
                      <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">
                        Digitalizada
                      </span>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4">
                  {!correspondencia.retirada && (
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => marcarRetirada(correspondencia.id)}
                    >
                      Marcar Retirada
                    </Button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
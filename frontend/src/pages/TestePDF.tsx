import { useEffect, useState } from 'react';
import { contratosApi } from '../api/contratos';
import { PDFDownloadButton } from '../components/ui/PDFDownloadButton';

interface Contrato {
  id: string;
  numeroContrato: string;
  cliente: {
    razaoSocial: string;
  };
  status: string;
}

export function TestePDF() {
  const [contratos, setContratos] = useState<Contrato[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContratos = async () => {
      try {
        const response = await contratosApi.getAll();
        setContratos(response.data as any);
      } catch (error) {
        console.error('Erro ao carregar contratos:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchContratos();
  }, []);

  if (loading) {
    return <div className="p-8">Carregando...</div>;
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Teste de Geração de PDF</h1>
      
      {contratos.length === 0 ? (
        <p>Nenhum contrato encontrado</p>
      ) : (
        <div className="space-y-4">
          {contratos.map((contrato) => (
            <div key={contrato.id} className="border p-4 rounded-lg">
              <h3 className="font-semibold">{contrato.numeroContrato}</h3>
              <p className="text-gray-600">{contrato.cliente.razaoSocial}</p>
              <p className="text-sm text-gray-500">Status: {contrato.status}</p>
              
              <div className="flex gap-2 mt-4">
                <PDFDownloadButton 
                  contratoId={contrato.id} 
                  tipo="contrato" 
                />
                <PDFDownloadButton 
                  contratoId={contrato.id} 
                  tipo="comprovante" 
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
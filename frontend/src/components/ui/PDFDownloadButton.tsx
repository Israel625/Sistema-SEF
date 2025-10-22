import { useState } from 'react';
import { Download } from 'lucide-react';
import { contratosApi } from '../../api/contratos';

interface PDFDownloadButtonProps {
  contratoId: string;
  tipo: 'contrato' | 'comprovante';
  label?: string;
}

export function PDFDownloadButton({ contratoId, tipo, label }: PDFDownloadButtonProps) {
  const [loading, setLoading] = useState(false);

  const handleDownload = async () => {
    try {
      setLoading(true);
      
      if (tipo === 'contrato') {
        await contratosApi.downloadContratoPDF(contratoId);
      } else {
        await contratosApi.downloadComprovantePDF(contratoId);
      }
    } catch (error) {
      console.error('Erro ao baixar PDF:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleDownload}
      disabled={loading}
      className="inline-flex items-center gap-1 px-2 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
    >
      <Download size={12} />
      {loading ? 'Gerando...' : (label || `${tipo === 'contrato' ? 'Contrato' : 'Comprovante'}`)}
    </button>
  );
}
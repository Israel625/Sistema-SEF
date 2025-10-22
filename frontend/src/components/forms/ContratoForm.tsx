import { useForm } from 'react-hook-form';
import { Button } from '../ui/Button';
import { useEffect, useState } from 'react';
import { clientesApi } from '../../api/clientes';
import { enderecosApi } from '../../api/enderecos';

interface ContratoFormData {
  clienteId: string;
  enderecoId: string;
  dataInicio: string;
  dataFim: string;
  plano: 'MENSAL' | 'TRIMESTRAL' | 'SEMESTRAL' | 'ANUAL';
  valorMensal: number;
  renovacaoAutomatica: boolean;
  observacoes?: string;
}

interface ContratoFormProps {
  onSubmit: (data: ContratoFormData) => void;
  loading?: boolean;
}

export function ContratoForm({ onSubmit, loading }: ContratoFormProps) {
  const { register, handleSubmit, watch } = useForm<ContratoFormData>();
  const [clientes, setClientes] = useState<any[]>([]);
  const [enderecos, setEnderecos] = useState<any[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [clientesRes, enderecosRes] = await Promise.all([
        clientesApi.getAll(),
        enderecosApi.getAll()
      ]);
      setClientes(clientesRes.data);
      setEnderecos(enderecosRes.data);
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
    }
  };

  const enderecoSelecionado = enderecos.find(e => e.id === watch('enderecoId'));

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Cliente *</label>
          <select {...register('clienteId')} required className="w-full border rounded px-3 py-2">
            <option value="">Selecione...</option>
            {clientes.map(c => (
              <option key={c.id} value={c.id}>{c.razaoSocial}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Endereço *</label>
          <select {...register('enderecoId')} required className="w-full border rounded px-3 py-2">
            <option value="">Selecione...</option>
            {enderecos.map(e => (
              <option key={e.id} value={e.id}>{e.logradouro}, {e.numero} - {e.cidade}/{e.uf}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Data Início *</label>
          <input {...register('dataInicio')} type="date" required className="w-full border rounded px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Data Fim *</label>
          <input {...register('dataFim')} type="date" required className="w-full border rounded px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Plano *</label>
          <select {...register('plano')} required className="w-full border rounded px-3 py-2">
            <option value="MENSAL">Mensal</option>
            <option value="TRIMESTRAL">Trimestral</option>
            <option value="SEMESTRAL">Semestral</option>
            <option value="ANUAL">Anual</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Valor Mensal (R$) *</label>
          <input 
            {...register('valorMensal', { valueAsNumber: true })} 
            type="number" 
            step="0.01" 
            required 
            defaultValue={enderecoSelecionado?.valorMensal || 0}
            className="w-full border rounded px-3 py-2" 
          />
        </div>
      </div>

      <div>
        <label className="flex items-center gap-2">
          <input {...register('renovacaoAutomatica')} type="checkbox" />
          <span className="text-sm">Renovação Automática</span>
        </label>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Observações</label>
        <textarea {...register('observacoes')} rows={3} className="w-full border rounded px-3 py-2" />
      </div>

      <div className="flex justify-end gap-2 mt-6">
        <Button type="submit" disabled={loading}>
          {loading ? 'Salvando...' : 'Criar Contrato'}
        </Button>
      </div>
    </form>
  );
}
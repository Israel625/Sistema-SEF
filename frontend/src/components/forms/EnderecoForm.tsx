import { useForm } from 'react-hook-form';
import { Button } from '../ui/Button';

interface EnderecoFormData {
  logradouro: string;
  numero: string;
  complemento?: string;
  bairro: string;
  cidade: string;
  uf: string;
  cep: string;
  capacidadeMaxima: number;
  valorMensal: number;
}

interface EnderecoFormProps {
  onSubmit: (data: EnderecoFormData) => void;
  loading?: boolean;
}

export function EnderecoForm({ onSubmit, loading }: EnderecoFormProps) {
  const { register, handleSubmit } = useForm<EnderecoFormData>();

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2">
          <label className="block text-sm font-medium mb-1">Logradouro *</label>
          <input {...register('logradouro')} required className="w-full border rounded px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Número *</label>
          <input {...register('numero')} required className="w-full border rounded px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Complemento</label>
          <input {...register('complemento')} className="w-full border rounded px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Bairro *</label>
          <input {...register('bairro')} required className="w-full border rounded px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">CEP *</label>
          <input {...register('cep')} required className="w-full border rounded px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Cidade *</label>
          <input {...register('cidade')} required className="w-full border rounded px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">UF *</label>
          <input {...register('uf')} required maxLength={2} className="w-full border rounded px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Capacidade Máxima *</label>
          <input {...register('capacidadeMaxima', { valueAsNumber: true })} type="number" required className="w-full border rounded px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Valor Mensal (R$) *</label>
          <input {...register('valorMensal', { valueAsNumber: true })} type="number" step="0.01" required className="w-full border rounded px-3 py-2" />
        </div>
      </div>

      <div className="flex justify-end gap-2 mt-6">
        <Button type="submit" disabled={loading}>
          {loading ? 'Salvando...' : 'Salvar Endereço'}
        </Button>
      </div>
    </form>
  );
}
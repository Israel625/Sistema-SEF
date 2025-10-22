import { useForm } from 'react-hook-form';
import { Button } from '../ui/Button';

interface ClienteFormData {
  razaoSocial: string;
  nomeFantasia?: string;
  cnpj: string;
  inscricaoEstadual?: string;
  representanteLegal: {
    nome: string;
    cpf: string;
    rg: string;
  };
  contatos: {
    email: string;
    telefone: string;
    whatsapp?: string;
  };
}

interface ClienteFormProps {
  onSubmit: (data: ClienteFormData) => void;
  loading?: boolean;
}

export function ClienteForm({ onSubmit, loading }: ClienteFormProps) {
  const { register, handleSubmit } = useForm<ClienteFormData>();

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Razão Social *</label>
          <input {...register('razaoSocial')} required className="w-full border rounded px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Nome Fantasia</label>
          <input {...register('nomeFantasia')} className="w-full border rounded px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">CNPJ *</label>
          <input {...register('cnpj')} required className="w-full border rounded px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Inscrição Estadual</label>
          <input {...register('inscricaoEstadual')} className="w-full border rounded px-3 py-2" />
        </div>
      </div>

      <h3 className="font-semibold mt-4">Representante Legal</h3>
      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Nome *</label>
          <input {...register('representanteLegal.nome')} required className="w-full border rounded px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">CPF *</label>
          <input {...register('representanteLegal.cpf')} required className="w-full border rounded px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">RG *</label>
          <input {...register('representanteLegal.rg')} required className="w-full border rounded px-3 py-2" />
        </div>
      </div>

      <h3 className="font-semibold mt-4">Contatos</h3>
      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Email *</label>
          <input {...register('contatos.email')} type="email" required className="w-full border rounded px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Telefone *</label>
          <input {...register('contatos.telefone')} required className="w-full border rounded px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">WhatsApp</label>
          <input {...register('contatos.whatsapp')} className="w-full border rounded px-3 py-2" />
        </div>
      </div>

      <div className="flex justify-end gap-2 mt-6">
        <Button type="submit" disabled={loading}>
          {loading ? 'Salvando...' : 'Salvar Cliente'}
        </Button>
      </div>
    </form>
  );
}
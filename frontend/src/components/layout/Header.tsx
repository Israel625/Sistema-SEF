import { Button } from '../ui/Button';
import { LogOut } from 'lucide-react';

interface HeaderProps {
  user?: {
    nome: string;
    email: string;
  };
  onLogout: () => void;
}

export function Header({ user, onLogout }: HeaderProps) {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">
            Bem-vindo, {user?.nome || 'Usuário'}
          </h2>
          <p className="text-sm text-gray-500">{user?.email}</p>
        </div>

        <div className="flex items-center space-x-4">
          <Button variant="outline" onClick={onLogout}>
            <LogOut size={16} className="mr-2" />
            Sair
          </Button>
        </div>
      </div>
    </header>
  );
}
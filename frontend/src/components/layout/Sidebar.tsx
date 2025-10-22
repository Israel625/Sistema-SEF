import { Link, useLocation } from 'react-router-dom';
import { BarChart3, Users, Home, FileText, Mail, DollarSign, Building2 } from 'lucide-react';

const menuItems = [
  { path: '/admin', label: 'Dashboard', icon: BarChart3 },
  { path: '/admin/clientes', label: 'Clientes', icon: Users },
  { path: '/admin/enderecos', label: 'Endereços', icon: Home },
  { path: '/admin/contratos', label: 'Contratos', icon: FileText },
  { path: '/admin/correspondencias', label: 'Correspondências', icon: Mail },
  { path: '/admin/financeiro', label: 'Financeiro', icon: DollarSign },
];

export function Sidebar() {
  const location = useLocation();

  return (
    <div className="bg-gray-800 text-white w-64 min-h-screen p-4">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <img src="/logo.png" alt="SEF Logo" className="w-10 h-10 object-contain" onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.nextElementSibling?.classList.remove('hidden'); }} />
          <Building2 size={32} className="text-blue-400 hidden" />
          <div>
            <h1 className="text-xl font-bold">SEF Admin</h1>
          </div>
        </div>
        <p className="text-gray-400 text-sm ml-13">Sistema de Endereços Fiscais</p>
      </div>

      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center space-x-3 px-4 py-2 rounded-lg transition-colors ${
                location.pathname === item.path
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-300 hover:bg-gray-700 hover:text-white'
              }`}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
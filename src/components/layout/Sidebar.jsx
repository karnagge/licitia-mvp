import { Link, useLocation } from 'react-router-dom';

const menuItems = [
  { id: 'dashboard', icon: '🏠', label: 'Projetos', path: '/' },
  { id: 'new-project', icon: '➕', label: 'Novo Projeto', path: '/novo-projeto' },
  { id: 'templates', icon: '📄', label: 'Templates', path: '/templates' },
  { id: 'settings', icon: '⚙️', label: 'Configurações', path: '/configuracoes' }
];

const Sidebar = () => {
  const location = useLocation();
  
  return (
    <aside className="w-64 bg-white border-r border-gray-200 min-h-screen">
      <nav className="p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            
            return (
              <li key={item.id}>
                <Link
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    isActive
                      ? 'bg-blue-50 border-l-4 border-blue-600 text-blue-700 font-semibold'
                      : 'hover:bg-gray-100 text-gray-700'
                  }`}
                >
                  <span className="text-xl">{item.icon}</span>
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;

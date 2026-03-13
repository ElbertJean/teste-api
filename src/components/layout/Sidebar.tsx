import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, FolderKanban, Settings, HelpCircle, ChevronLeft, ChevronRight, Database, Users, FileCheck, ShoppingCart, Archive } from 'lucide-react';
import clsx from 'clsx';

const navItems = [
    { name: 'Visão Geral', path: '/', icon: LayoutDashboard },
    { name: 'Projetos', path: '/projetos', icon: FolderKanban },
    { name: 'Fornecedores', path: '/fornecedores', icon: Users },
    { name: 'Solicitações', path: '/solicitacoes', icon: FileCheck },
    { name: 'Compras', path: '/compras', icon: ShoppingCart },
    { name: 'Estoque', path: '/estoque', icon: Archive },
    { name: 'Base de Dados', path: '/dados', icon: Database },
];

interface SidebarProps {
    isCollapsed: boolean;
    onToggle: () => void;
}

export default function Sidebar({ isCollapsed, onToggle }: SidebarProps) {
    const location = useLocation();

    return (
        <aside
            className={clsx(
                "bg-gray-900 text-white flex flex-col h-screen fixed transition-all duration-300 z-20",
                isCollapsed ? "w-20" : "w-64"
            )}
        >
            <div className={clsx("p-6 flex items-center", isCollapsed ? "justify-center" : "space-x-3")}>
                <div className="w-8 h-8 rounded bg-blue-500 flex items-center justify-center font-bold text-xl shrink-0">
                    S
                </div>
                {!isCollapsed && <span className="text-xl font-semibold whitespace-nowrap tracking-wide">SIATT</span>}
            </div>

            <button
                onClick={onToggle}
                className="absolute -right-3 top-8 bg-gray-800 rounded-full p-1 border border-gray-700 text-gray-300 hover:text-white hover:bg-gray-700 transition-colors"
            >
                {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
            </button>

            <nav className="flex-1 px-4 mt-6 space-y-2">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = location.pathname === item.path;
                    return (
                        <Link
                            key={item.name}
                            to={item.path}
                            title={isCollapsed ? item.name : undefined}
                            className={clsx(
                                "flex items-center px-4 py-3 rounded-lg transition-colors",
                                isCollapsed ? "justify-center space-x-0" : "space-x-3",
                                isActive
                                    ? "bg-blue-600 text-white"
                                    : "text-gray-300 hover:bg-gray-800 hover:text-white"
                            )}
                        >
                            <Icon size={20} className="shrink-0" />
                            {!isCollapsed && <span className="whitespace-nowrap">{item.name}</span>}
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-gray-800 space-y-2">
                <Link
                    to="/configuracoes"
                    title={isCollapsed ? "Configurações" : undefined}
                    className={clsx(
                        "flex items-center py-2 transition-colors w-full rounded-lg",
                        isCollapsed ? "justify-center px-0 space-x-0" : "px-4 space-x-3 text-left",
                        location.pathname === '/configuracoes' ? "bg-gray-800 text-white" : "text-gray-400 hover:text-white hover:bg-gray-800"
                    )}
                >
                    <Settings size={20} className="shrink-0" />
                    {!isCollapsed && <span>Configurações</span>}
                </Link>
                <Link
                    to="/ajuda"
                    title={isCollapsed ? "Ajuda" : undefined}
                    className={clsx(
                        "flex items-center py-2 transition-colors w-full rounded-lg",
                        isCollapsed ? "justify-center px-0 space-x-0" : "px-4 space-x-3 text-left",
                        location.pathname === '/ajuda' ? "bg-gray-800 text-white" : "text-gray-400 hover:text-white hover:bg-gray-800"
                    )}
                >
                    <HelpCircle size={20} className="shrink-0" />
                    {!isCollapsed && <span>Ajuda</span>}
                </Link>
            </div>
        </aside>
    );
}

import { Bell, Search, UserCircle } from 'lucide-react';

export default function Header() {
    return (
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 sticky top-0 z-10">
            <div className="flex items-center flex-1">
                <div className="relative w-96">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                        <Search size={18} />
                    </span>
                    <input
                        type="text"
                        placeholder="Buscar projetos, programas..."
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    />
                </div>
            </div>

            <div className="flex items-center space-x-4 text-gray-500">
                <button className="p-2 hover:bg-gray-100 rounded-full relative">
                    <Bell size={20} />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                </button>
                <div className="h-8 w-px bg-gray-300 mx-2"></div>
                <div className="flex items-center space-x-2 cursor-pointer hover:bg-gray-50 p-1 pr-2 rounded-full border border-transparent shadow-sm hover:border-gray-200 transition-all">
                    <UserCircle size={32} className="text-gray-400" />
                    <span className="text-sm font-medium text-gray-700 hidden sm:block">Gestor Alpha</span>
                </div>
            </div>
        </header>
    );
}

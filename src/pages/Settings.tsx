import { useState } from 'react';
import { User, Bell, Shield, Paintbrush, Save } from 'lucide-react';
import clsx from 'clsx';

export default function Settings() {
    const [activeTab, setActiveTab] = useState('perfil');

    const tabs = [
        { id: 'perfil', name: 'Perfil', icon: User },
        { id: 'notificacoes', name: 'Notificações', icon: Bell },
        { id: 'seguranca', name: 'Segurança', icon: Shield },
        { id: 'aparencia', name: 'Aparência', icon: Paintbrush },
    ];

    return (
        <div className="space-y-6 max-w-5xl mx-auto pb-10">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Configurações</h1>
                <p className="text-gray-500 mt-1">Gerencie suas preferências e configurações de conta.</p>
            </div>

            <div className="flex flex-col md:flex-row gap-8 bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden min-h-[500px]">

                {/* Menu Lateral de Tabs */}
                <div className="w-full md:w-64 bg-gray-50 border-r border-gray-200 p-6 space-y-2">
                    {tabs.map(tab => {
                        const Icon = tab.icon;
                        const isActive = activeTab === tab.id;
                        return (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={clsx(
                                    "flex items-center space-x-3 w-full px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                                    isActive
                                        ? "bg-blue-100 text-blue-700"
                                        : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                                )}
                            >
                                <Icon size={18} />
                                <span>{tab.name}</span>
                            </button>
                        );
                    })}
                </div>

                {/* Conteúdo das Tabs */}
                <div className="flex-1 p-8">
                    {activeTab === 'perfil' && (
                        <div className="space-y-6 animate-in fade-in duration-300">
                            <h2 className="text-lg font-bold text-gray-900 mb-4 border-b pb-2">Informações do Perfil</h2>

                            <div className="flex items-center space-x-6">
                                <div className="w-24 h-24 rounded-full bg-blue-500 flex items-center justify-center text-white text-3xl font-bold">
                                    EJ
                                </div>
                                <div>
                                    <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                                        Alterar Avatar
                                    </button>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Nome Completo</label>
                                    <input type="text" defaultValue="Elbert Jean" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Cargo</label>
                                    <input type="text" defaultValue="Gerente de Projetos" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">E-mail Corporativo</label>
                                    <input type="email" defaultValue="elbert.jean@enterprise.com" className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-500 cursor-not-allowed outline-none" disabled />
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'notificacoes' && (
                        <div className="space-y-6 animate-in fade-in duration-300">
                            <h2 className="text-lg font-bold text-gray-900 mb-4 border-b pb-2">Preferências de Notificação</h2>

                            <div className="space-y-4">
                                {[
                                    { title: 'Alertas de Orçamento', desc: 'Receber aviso quando projetos atingirem 80% do orçamento.' },
                                    { title: 'Novos Projetos', desc: 'Ser notificado quando um novo projeto for cadastrado em seu programa.' },
                                    { title: 'Relatórios Semanais', desc: 'Receber sumário financeiro e evolução semanal por e-mail.' }
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center justify-between p-4 border rounded-xl">
                                        <div>
                                            <p className="font-medium text-gray-900">{item.title}</p>
                                            <p className="text-sm text-gray-500">{item.desc}</p>
                                        </div>
                                        <label className="relative inline-flex items-center cursor-pointer">
                                            <input type="checkbox" className="sr-only peer" defaultChecked={i !== 1} />
                                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                                        </label>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {(activeTab === 'seguranca' || activeTab === 'aparencia') && (
                        <div className="flex flex-col items-center justify-center h-full text-gray-400 py-12 animate-in fade-in duration-300">
                            <Paintbrush size={48} className="mb-4 text-gray-300" />
                            <p>Ajustes de {activeTab === 'seguranca' ? 'Segurança' : 'Aparência'} estarão disponíveis em breve.</p>
                        </div>
                    )}

                    <div className="mt-8 pt-6 border-t border-gray-100 flex justify-end">
                        <button className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-medium transition-colors shadow-sm">
                            <Save size={18} />
                            <span>Salvar Alterações</span>
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
}

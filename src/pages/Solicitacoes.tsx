import { useState } from 'react';
import { dim_solicitacao, dim_material } from '../data/mockData';
import { Search, FileCheck } from 'lucide-react';
import clsx from 'clsx';

export default function Solicitacoes() {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');

    const formatDateId = (dateId: number | null | undefined) => {
        if (!dateId) return '-';
        const s = String(dateId);
        if (s.length !== 8) return s;
        return `${s.substring(6, 8)}/${s.substring(4, 6)}/${s.substring(0, 4)}`;
    };

    const filteredSolicitacoes = dim_solicitacao.filter(s => {
        const mat = dim_material.find(m => m.id === s.material_id);
        const matchesSearch = (s.numero_solicitacao || '').toLowerCase().includes(searchTerm.toLowerCase()) || 
                               (mat?.descricao || '').toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = filterStatus === 'all' || s.status === filterStatus;
        
        return matchesSearch && matchesStatus;
    });

    return (
        <div className="space-y-6 pb-10">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                        <FileCheck className="text-blue-600" />
                        Solicitações de Compras
                    </h1>
                    <p className="text-gray-500 mt-1">Acompanhamento das requisições de compras internas.</p>
                </div>
            </div>

            {/* Filtros e Busca */}
            <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                <div className="relative flex-1 w-full md:max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                        type="text"
                        placeholder="Buscar por Número ou Descrição..."
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                    <select
                        className="px-4 py-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-gray-700"
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                    >
                        <option value="all">Todos os Status</option>
                        <option value="Aprovada">Aprovada</option>
                        <option value="Pendente">Pendente</option>
                        <option value="Rejeitada">Rejeitada</option>
                        <option value="Cancelada">Cancelada</option>
                        <option value="Emitido">Emitido</option>
                    </select>
                </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm whitespace-nowrap">
                        <thead className="bg-gray-50 text-gray-500 font-medium border-b border-gray-200">
                            <tr>
                                <th className="px-6 py-4">Nº Solicitação</th>
                                <th className="px-6 py-4">Data</th>
                                <th className="px-6 py-4">Prioridade</th>
                                <th className="px-6 py-4">Material</th>
                                <th className="px-6 py-4 text-right">Qtd</th>
                                <th className="px-6 py-4">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {filteredSolicitacoes.map(s => {
                                const mat = dim_material.find(m => m.id === s.material_id);
                                return (
                                    <tr key={s.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 font-medium text-gray-900">{s.numero_solicitacao}</td>
                                        <td className="px-6 py-4 text-gray-600">{formatDateId(s.data_solicitacao as any)}</td>
                                        <td className="px-6 py-4 text-gray-600">{s.prioridade}</td>
                                        <td className="px-6 py-4 text-gray-600 truncate max-w-[250px]" title={mat?.descricao || ''}>
                                            <div className="flex flex-col">
                                                <span className="font-medium text-gray-800">{mat?.codigo_material}</span>
                                                <span className="text-xs text-gray-500 truncate">{mat?.descricao}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-right font-medium text-gray-900">{s.quantidade}</td>
                                        <td className="px-6 py-4">
                                            <span className={clsx("inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium", 
                                                s.status === 'Aprovada' ? "bg-green-100 text-green-800" : 
                                                s.status === 'Pendente' ? "bg-yellow-100 text-yellow-800" : 
                                                s.status === 'Cancelada' ? "bg-red-100 text-red-800" : "bg-gray-100 text-gray-800")}>
                                                {s.status}
                                            </span>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
                {filteredSolicitacoes.length === 0 && (
                    <div className="py-12 text-center text-gray-500 bg-white">
                        Nenhuma solicitação encontrada para os filtros atuais.
                    </div>
                )}
            </div>
        </div>
    );
}

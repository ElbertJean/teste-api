import { useState } from 'react';
import { fato_compra, dim_fornecedor, dim_programa, ext_compras_projeto, dim_projeto } from '../data/mockData';
import { Search, ShoppingCart } from 'lucide-react';
import clsx from 'clsx';

export default function Compras() {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');
    const [filterProgram, setFilterProgram] = useState('all');

    const formatCurrency = (value: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

    const formatDateId = (dateId: number | null | undefined) => {
        if (!dateId) return '-';
        const s = String(dateId);
        if (s.length !== 8) return s;
        return `${s.substring(6, 8)}/${s.substring(4, 6)}/${s.substring(0, 4)}`;
    };

    // Mapear Programas para Pedidos de Compra.
    // Um pedido pode estar atrelado a múltiplos projetos. Se algum desses projetos pertence ao programa, o pedido é incluído.
    const filteredPedidos = fato_compra.filter(pc => {
        // Encontrar os projetos vinculados a este pedido
        const cpLinks = ext_compras_projeto.filter(cp => cp.pedido_compra_id === pc.id);
        const projectIds = cpLinks.map(cp => cp.projeto_id);
        const projects = dim_projeto.filter(p => projectIds.includes(p.id!));
        const programIds = Array.from(new Set(projects.map(p => p.programa_id)));

        const f = dim_fornecedor.find(x => x.id === pc.fornecedor_id);

        const matchesSearch = (pc.numero_pedido || '').toLowerCase().includes(searchTerm.toLowerCase()) || 
                              (f?.razao_social || '').toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = filterStatus === 'all' || pc.status === filterStatus;
        const matchesProgram = filterProgram === 'all' || programIds.includes(Number(filterProgram));
        
        return matchesSearch && matchesStatus && matchesProgram;
    });

    return (
        <div className="space-y-6 pb-10">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                        <ShoppingCart className="text-blue-600" />
                        Compras (Pedidos via Projetos)
                    </h1>
                    <p className="text-gray-500 mt-1">Acompanhamento dos pedidos de compras consolidados.</p>
                </div>
            </div>

            {/* Filtros e Busca */}
            <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                <div className="relative flex-1 w-full md:max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                        type="text"
                        placeholder="Buscar por Número do Pedido ou Fornecedor..."
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                    <select
                        className="px-4 py-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-gray-700"
                        value={filterProgram}
                        onChange={(e) => setFilterProgram(e.target.value)}
                    >
                        <option value="all">Todos os Programas</option>
                        {dim_programa.map(p => (
                            <option key={p.id} value={p.id || ''}>{p.nome_programa}</option>
                        ))}
                    </select>

                    <select
                        className="px-4 py-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-gray-700"
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                    >
                        <option value="all">Todos os Status</option>
                        <option value="Emitido">Emitido</option>
                        <option value="Em processamento">Em processamento</option>
                        <option value="Entregue">Entregue</option>
                    </select>
                </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm whitespace-nowrap">
                        <thead className="bg-gray-50 text-gray-500 font-medium border-b border-gray-200">
                            <tr>
                                <th className="px-6 py-4">Pedido</th>
                                <th className="px-6 py-4">Emissão</th>
                                <th className="px-6 py-4">Fornecedor</th>
                                <th className="px-6 py-4">Condição Pgto</th>
                                <th className="px-6 py-4 text-right">Valor Total</th>
                                <th className="px-6 py-4">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {filteredPedidos.map(pc => {
                                const f = dim_fornecedor.find(x => x.id === pc.fornecedor_id);
                                return (
                                    <tr key={pc.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 font-medium text-gray-900">{pc.numero_pedido}</td>
                                        <td className="px-6 py-4 text-gray-600">{formatDateId(pc.data_pedido)}</td>
                                        <td className="px-6 py-4 text-gray-600 truncate max-w-[200px]" title={f?.razao_social || ''}>{f?.razao_social || 'Desconhecido'}</td>
                                        <td className="px-6 py-4 text-gray-600">N/A</td>
                                        <td className="px-6 py-4 text-right font-medium text-emerald-700">{formatCurrency(pc.valor_total || 0)}</td>
                                        <td className="px-6 py-4">
                                            <span className={clsx("inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium", pc.status === 'Emitido' ? "bg-blue-100 text-blue-800" : pc.status === 'Entregue' ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800")}>{pc.status}</span>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
                {filteredPedidos.length === 0 && (
                    <div className="py-12 text-center text-gray-500 bg-white">
                        Nenhum pedido de compra encontrado para os filtros atuais.
                    </div>
                )}
            </div>
        </div>
    );
}

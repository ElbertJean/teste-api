import { useState } from 'react';
import { fornecedores, pedidos_compra, solicitacoes_compra } from '../data/mockData';
import { Search, Users } from 'lucide-react';
import clsx from 'clsx';

export default function Fornecedores() {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');
    const [filterCategoria, setFilterCategoria] = useState('all');

    const categoriasUnicas = Array.from(new Set(fornecedores.map(f => f.categoria_fornecedor).filter(Boolean)));

    const filteredFornecedores = fornecedores.filter(f => {
        const matchesSearch = (f.razao_social || '').toLowerCase().includes(searchTerm.toLowerCase()) || 
                              String(f.cnpj || '').includes(searchTerm);
        const matchesStatus = filterStatus === 'all' || f.status === filterStatus;
        const matchesCategoria = filterCategoria === 'all' || f.categoria_fornecedor === filterCategoria;
        
        return matchesSearch && matchesStatus && matchesCategoria;
    });

    return (
        <div className="space-y-6 pb-10">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                        <Users className="text-blue-600" />
                        Fornecedores Registrados
                    </h1>
                    <p className="text-gray-500 mt-1">Gestão e acompanhamento da base de fornecedores.</p>
                </div>
            </div>

            {/* Filtros e Busca */}
            <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                <div className="relative flex-1 w-full md:max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                        type="text"
                        placeholder="Buscar por Razão Social ou CNPJ..."
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                     <select
                        className="px-4 py-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-gray-700"
                        value={filterCategoria}
                        onChange={(e) => setFilterCategoria(e.target.value)}
                    >
                        <option value="all">Todas as Categorias</option>
                        {categoriasUnicas.map(cat => (
                            <option key={cat} value={cat || ''}>{cat}</option>
                        ))}
                    </select>

                    <select
                        className="px-4 py-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-gray-700"
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                    >
                        <option value="all">Todos os Status</option>
                        <option value="Ativo">Ativo</option>
                        <option value="Inativo">Inativo</option>
                        <option value="Bloqueado">Bloqueado</option>
                    </select>
                </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm whitespace-nowrap">
                        <thead className="bg-gray-50 text-gray-500 font-medium border-b border-gray-200">
                            <tr>
                                <th className="px-6 py-4">Razão Social</th>
                                <th className="px-6 py-4">CNPJ</th>
                                <th className="px-6 py-4">Cidade/Estado</th>
                                <th className="px-6 py-4">Categoria</th>
                                <th className="px-6 py-4">Condição Pgto</th>
                                <th className="px-6 py-4 text-center">Qtd Solicit.</th>
                                <th className="px-6 py-4 text-center">Qtd Pedidos</th>
                                <th className="px-6 py-4">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {filteredFornecedores.map(f => {
                                const qtdSolicitacoes = solicitacoes_compra.filter(s => s.fornecedor === f.razao_social || s.fornecedor === f.nome_fantasia).length;
                                const qtdPedidos = pedidos_compra.filter(p => p.fornecedor_id === f.id).length;
                                return (
                                    <tr key={f.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 font-medium text-gray-900">{f.razao_social}</td>
                                        <td className="px-6 py-4 text-gray-600">{f.cnpj}</td>
                                        <td className="px-6 py-4 text-gray-600">{f.cidade} - {f.estado}</td>
                                        <td className="px-6 py-4 text-gray-600">{f.categoria_fornecedor}</td>
                                        <td className="px-6 py-4 text-gray-600">{f.condicao_pagamento}</td>
                                        <td className="px-6 py-4 text-center font-medium text-blue-600">{qtdSolicitacoes}</td>
                                        <td className="px-6 py-4 text-center font-medium text-purple-600">{qtdPedidos}</td>
                                        <td className="px-6 py-4">
                                            <span className={clsx("inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium", f.status === 'Ativo' ? "bg-green-100 text-green-800" : f.status === 'Inativo' ? "bg-red-100 text-red-800" : "bg-gray-100 text-gray-800")}>{f.status}</span>
                                        </td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>
                {filteredFornecedores.length === 0 && (
                    <div className="py-12 text-center text-gray-500 bg-white">
                        Nenhum fornecedor encontrado para os filtros atuais.
                    </div>
                )}
            </div>
        </div>
    );
}

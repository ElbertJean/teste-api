import { useState } from 'react';
import { estoque_materiais_projeto, materiais_engenharia_eletronica, projetos_programas, programas_empresa } from '../data/mockData';
import { Search, Archive } from 'lucide-react';

export default function Estoque() {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterCategoria, setFilterCategoria] = useState('all');
    const [filterProgram, setFilterProgram] = useState('all');

    const categoriasUnicas = Array.from(new Set(materiais_engenharia_eletronica.map(m => m.categoria).filter(Boolean)));

    const filteredEstoque = estoque_materiais_projeto.filter(est => {
        const mat = materiais_engenharia_eletronica.find(m => m.id === est.material_id);
        const proj = projetos_programas.find(p => p.id === est.projeto_id);

        const matchesSearch = (mat?.codigo_material || '').toLowerCase().includes(searchTerm.toLowerCase()) || 
                              (mat?.descricao || '').toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategoria = filterCategoria === 'all' || mat?.categoria === filterCategoria;
        const matchesProgram = filterProgram === 'all' || proj?.programa_id === Number(filterProgram);
        
        return matchesSearch && matchesCategoria && matchesProgram;
    });

    return (
        <div className="space-y-6 pb-10">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                        <Archive className="text-blue-600" />
                        Estoque Físico de Materiais
                    </h1>
                    <p className="text-gray-500 mt-1">Gestão de inventário e alocação por projetos.</p>
                </div>
            </div>

            {/* Filtros e Busca */}
            <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                <div className="relative flex-1 w-full md:max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                        type="text"
                        placeholder="Buscar por Código ou Descrição do Material..."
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
                        {programas_empresa.map(p => (
                            <option key={p.id} value={p.id || ''}>{p.nome_programa}</option>
                        ))}
                    </select>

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
                </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm whitespace-nowrap">
                        <thead className="bg-gray-50 text-gray-500 font-medium border-b border-gray-200">
                            <tr>
                                <th className="px-6 py-4">Código Material</th>
                                <th className="px-6 py-4">Descrição</th>
                                <th className="px-6 py-4">Categoria</th>
                                <th className="px-6 py-4">Projeto Alocado</th>
                                <th className="px-6 py-4 text-right">Quantidade</th>
                                <th className="px-6 py-4">Localização</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {filteredEstoque.map(est => {
                                const m = materiais_engenharia_eletronica.find(x => x.id === est.material_id);
                                const proj = projetos_programas.find(x => x.id === est.projeto_id);
                                return (
                                    <tr key={est.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 font-medium text-gray-900">{m?.codigo_material}</td>
                                        <td className="px-6 py-4 text-gray-600 truncate max-w-[250px]" title={m?.descricao || ''}>{m?.descricao}</td>
                                        <td className="px-6 py-4 text-gray-600">{m?.categoria || '-'}</td>
                                        <td className="px-6 py-4 text-gray-600">
                                            <div className="flex flex-col">
                                                <span className="font-medium text-gray-800">{proj?.codigo_projeto}</span>
                                                <span className="text-xs text-gray-500 truncate max-w-[150px]" title={proj?.nome_projeto || ''}>{proj?.nome_projeto}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-right font-medium">{est.quantidade}</td>
                                        <td className="px-6 py-4 text-gray-500">{est.localizacao}</td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
                {filteredEstoque.length === 0 && (
                    <div className="py-12 text-center text-gray-500 bg-white">
                        Nenhum item em estoque encontrado para os filtros atuais.
                    </div>
                )}
            </div>
        </div>
    );
}

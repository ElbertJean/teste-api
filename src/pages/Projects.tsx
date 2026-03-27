import { useState } from 'react';
import { dim_programa, dim_projeto, fato_compra, ext_compras_projeto } from '../data/mockData';
import { Search, MoreVertical, Calendar, DollarSign, Activity, X, LayoutGrid, List } from 'lucide-react';
import clsx from 'clsx';
import type { dim_projetoType } from '../data/dbGenerated';

export default function Projects() {
    const [searchTerm, setSearchTerm] = useState('');
    const [projectList, setProjectList] = useState<dim_projetoType[]>(dim_projeto);
    const [viewMode, setViewMode] = useState<'cards' | 'list'>('cards');
    const [filterProgram, setFilterProgram] = useState<string>('all');
    const [filterStatus, setFilterStatus] = useState<string>('all');

    // Modal state
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newProject, setNewProject] = useState({
        nome_projeto: '',
        programa_id: dim_programa[0]?.id || 1,
        status: 'Planejamento' as const,
        data_inicio: '',
        responsavel: ''
    });

    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
    };

    const formatDateId = (dateId: number | null | undefined) => {
        if (!dateId) return '-';
        const s = String(dateId);
        if (s.length !== 8) return s;
        return `${s.substring(6, 8)}/${s.substring(4, 6)}/${s.substring(0, 4)}`;
    };

    const dateToId = (dateStr: string) => {
        if (!dateStr) return 0;
        return Number(dateStr.replace(/-/g, ''));
    };

    const getProjectCost = (projectId: number | null) => {
        if (!projectId) return 0;
        // Obter os pedidos de compra atrelados ao projeto
        const comprasDoProjeto = ext_compras_projeto.filter(cp => cp.projeto_id === projectId);
        let materiaisCost = 0;
        comprasDoProjeto.forEach(cp => {
            const pedido = fato_compra.find(p => p.id === cp.pedido_compra_id);
            if (pedido) materiaisCost += (pedido.valor_total || 0);
        });

        let hoursCost = 0; 

        return materiaisCost + hoursCost;
    };

    const filteredProjects = projectList.filter(p => {
        const matchesSearch = (p.nome_projeto || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
            (p.codigo_projeto || '').toLowerCase().includes(searchTerm.toLowerCase());
        const matchesProgram = filterProgram === 'all' || p.programa_id === Number(filterProgram);
        const matchesStatus = filterStatus === 'all' || p.status === filterStatus;
        return matchesSearch && matchesProgram && matchesStatus;
    });

    const handleAddProject = (e: React.FormEvent) => {
        e.preventDefault();
        const createdProject: dim_projetoType = {
            id: projectList.length + 1,
            codigo_projeto: `PRJ00${projectList.length + 1}`,
            ...newProject,
            programa_id: Number(newProject.programa_id),
            custo_hora: 0,
            data_inicio: dateToId(newProject.data_inicio),
            data_fim_prevista: 0
        };
        setProjectList([...projectList, createdProject]);
        setIsModalOpen(false);
        setNewProject({
            nome_projeto: '',
            programa_id: dim_programa[0]?.id || 1,
            status: 'Planejamento',
            data_inicio: '',
            responsavel: ''
        });
    };

    return (
        <div className="space-y-6 pb-10">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Projetos Institucionais</h1>
                    <p className="text-gray-500 mt-1">Gerenciamento e acompanhamento detalhado de iniciativas.</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium shadow-sm transition-colors"
                >
                    + Novo Projeto
                </button>
            </div>

            {/* Filtros e Busca */}
            <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                <div className="relative flex-1 w-full md:max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                        type="text"
                        placeholder="Buscar projetos..."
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
                        <option value="Planejamento">Planejamento</option>
                        <option value="Em desenvolvimento">Em desenvolvimento</option>
                        <option value="Em testes">Em testes</option>
                        <option value="Concluído">Concluído</option>
                    </select>

                    <div className="flex bg-gray-100 p-1 rounded-lg border border-gray-200">
                        <button
                            onClick={() => setViewMode('cards')}
                            className={clsx("p-2 rounded-md transition-colors", viewMode === 'cards' ? "bg-white shadow-sm text-blue-600" : "text-gray-500 hover:text-gray-700")}
                            title="Visualização em Cards"
                        >
                            <LayoutGrid size={20} />
                        </button>
                        <button
                            onClick={() => setViewMode('list')}
                            className={clsx("p-2 rounded-md transition-colors", viewMode === 'list' ? "bg-white shadow-sm text-blue-600" : "text-gray-500 hover:text-gray-700")}
                            title="Visualização em Lista"
                        >
                            <List size={20} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Lista de Projetos */}
            {viewMode === 'cards' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProjects.map(project => {
                    const program = dim_programa.find(p => p.id === project.programa_id);
                    const totalCost = getProjectCost(project.id);

                    return (
                        <div key={project.id} className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow p-6 flex flex-col">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <span className={clsx(
                                        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium mb-2",
                                        project.status === 'Em desenvolvimento' ? "bg-blue-100 text-blue-800" :
                                            project.status === 'Concluído' ? "bg-green-100 text-green-800" :
                                            project.status === 'Em testes' ? "bg-yellow-100 text-yellow-800" :
                                                "bg-gray-100 text-gray-800"
                                    )}>
                                        {project.status}
                                    </span>
                                    <h3 className="text-lg font-bold text-gray-900 leading-tight truncate" title={project.nome_projeto || ''}>
                                        {project.nome_projeto || 'Sem nome'}
                                    </h3>
                                    <p className="text-sm text-gray-500 mt-1 truncate" title={program?.nome_programa || ''}>
                                        {program?.nome_programa || 'Programa não encontrado'}
                                    </p>
                                </div>
                                <button className="text-gray-400 hover:text-gray-600 shrink-0">
                                    <MoreVertical size={20} />
                                </button>
                            </div>

                            <div className="space-y-3 mb-6">
                                <div className="flex items-center text-sm text-gray-600">
                                    <Calendar size={16} className="mr-2 text-gray-400" />
                                    Início: {formatDateId(project.data_inicio)}
                                </div>
                                <div className="flex items-center text-sm text-gray-600">
                                    <Activity size={16} className="mr-2 text-gray-400" />
                                    Responsável: {project.responsavel || '-'}
                                </div>
                                <div className="flex items-center text-sm text-gray-600 font-medium text-emerald-700">
                                    <DollarSign size={16} className="mr-2 text-emerald-600" />
                                    Compras Geradas: {formatCurrency(totalCost)}
                                </div>
                            </div>
                        </div>
                    );
                })}
                {filteredProjects.length === 0 && (
                    <div className="col-span-full py-12 text-center text-gray-500 bg-white rounded-xl border border-gray-200 border-dashed">
                        Nenhum projeto encontrado.
                    </div>
                )}
            </div>
            ) : (
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden mt-6">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm whitespace-nowrap">
                            <thead className="bg-gray-50 text-gray-500 font-medium border-b border-gray-200">
                                <tr>
                                    <th className="px-6 py-4">Status</th>
                                    <th className="px-6 py-4">Projeto</th>
                                    <th className="px-6 py-4">Programa</th>
                                    <th className="px-6 py-4">Início</th>
                                    <th className="px-6 py-4">Responsável</th>
                                    <th className="px-6 py-4 text-right">Compras Geradas</th>
                                    <th className="px-6 py-4"></th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {filteredProjects.map(project => {
                                    const program = dim_programa.find(p => p.id === project.programa_id);
                                    const totalCost = getProjectCost(project.id);
                                    return (
                                        <tr key={project.id} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-6 py-4">
                                                <span className={clsx(
                                                    "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
                                                    project.status === 'Em desenvolvimento' ? "bg-blue-100 text-blue-800" :
                                                        project.status === 'Concluído' ? "bg-green-100 text-green-800" :
                                                        project.status === 'Em testes' ? "bg-yellow-100 text-yellow-800" :
                                                            "bg-gray-100 text-gray-800"
                                                )}>
                                                    {project.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 font-medium text-gray-900">{project.nome_projeto || 'Sem nome'}</td>
                                            <td className="px-6 py-4 text-gray-500">{program?.nome_programa || 'Programa não encontrado'}</td>
                                            <td className="px-6 py-4 text-gray-500">{formatDateId(project.data_inicio)}</td>
                                            <td className="px-6 py-4 text-gray-500">{project.responsavel || '-'}</td>
                                            <td className="px-6 py-4 text-right font-medium text-emerald-700">{formatCurrency(totalCost)}</td>
                                            <td className="px-6 py-4 text-right">
                                                <button className="text-gray-400 hover:text-gray-600">
                                                    <MoreVertical size={20} />
                                                </button>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                    {filteredProjects.length === 0 && (
                        <div className="py-12 text-center text-gray-500 bg-white">
                            Nenhum projeto encontrado.
                        </div>
                    )}
                </div>
            )}

            {/* Modal Novo Projeto */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                    <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-200">
                        <div className="flex justify-between items-center p-6 border-b border-gray-100">
                            <h2 className="text-xl font-bold text-gray-800">Novo Projeto</h2>
                            <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600 transition-colors">
                                <X size={24} />
                            </button>
                        </div>

                        <form onSubmit={handleAddProject} className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Nome do Projeto</label>
                                <input
                                    required
                                    type="text"
                                    value={newProject.nome_projeto}
                                    onChange={e => setNewProject({ ...newProject, nome_projeto: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Programa Vinculado</label>
                                <select
                                    required
                                    value={newProject.programa_id}
                                    onChange={e => setNewProject({ ...newProject, programa_id: Number(e.target.value) })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                                >
                                    {dim_programa.map(p => (
                                        <option key={p.id} value={p.id || 0}>{p.nome_programa}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Data de Início</label>
                                    <input
                                        required
                                        type="date"
                                        value={newProject.data_inicio}
                                        onChange={e => setNewProject({ ...newProject, data_inicio: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Responsável</label>
                                    <input
                                        required
                                        type="text"
                                        value={newProject.responsavel}
                                        onChange={e => setNewProject({ ...newProject, responsavel: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                                <select
                                    value={newProject.status}
                                    onChange={e => setNewProject({ ...newProject, status: e.target.value as any })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                                >
                                    <option value="Planejamento">Planejamento</option>
                                    <option value="Em desenvolvimento">Em desenvolvimento</option>
                                    <option value="Em testes">Em testes</option>
                                    <option value="Concluído">Concluído</option>
                                </select>
                            </div>

                            <div className="pt-4 flex justify-end space-x-3">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="px-4 py-2 text-gray-700 font-medium hover:bg-gray-100 rounded-lg transition-colors"
                                >
                                    Cancelar
                                </button>
                                <button
                                    type="submit"
                                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors shadow-sm"
                                >
                                    Salvar Projeto
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

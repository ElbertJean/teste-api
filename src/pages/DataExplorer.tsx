import { useState } from 'react';
import {
    programas_empresa,
    projetos_programas,
    tarefas_projeto,
    tempo_tarefas,
    fornecedores,
    materiais_engenharia_eletronica,
    solicitacoes_compra,
    pedidos_compra,
    compras_projeto,
    empenho_materiais,
    estoque_materiais_projeto
} from '../data/mockData';
import { Database as DatabaseIcon, Upload } from 'lucide-react';

type TableKey = 'programas_empresa' | 'projetos_programas' | 'tarefas_projeto' | 'tempo_tarefas' | 'fornecedores' | 'materiais_engenharia_eletronica' | 'solicitacoes_compra' | 'pedidos_compra' | 'compras_projeto' | 'empenho_materiais' | 'estoque_materiais_projeto';

const tablesConfig: { key: TableKey; label: string; data: any[] }[] = [
    { key: 'programas_empresa', label: 'Programas (Empresa)', data: programas_empresa },
    { key: 'projetos_programas', label: 'Projetos (Programas)', data: projetos_programas },
    { key: 'tarefas_projeto', label: 'Tarefas (Projeto)', data: tarefas_projeto },
    { key: 'tempo_tarefas', label: 'Horas (Tarefas)', data: tempo_tarefas },
    { key: 'fornecedores', label: 'Fornecedores', data: fornecedores },
    { key: 'materiais_engenharia_eletronica', label: 'Materiais (Eng. Eletrônica)', data: materiais_engenharia_eletronica },
    { key: 'solicitacoes_compra', label: 'Solicitações de Compra', data: solicitacoes_compra },
    { key: 'pedidos_compra', label: 'Pedidos de Compra', data: pedidos_compra },
    { key: 'compras_projeto', label: 'Compras (Projeto)', data: compras_projeto },
    { key: 'empenho_materiais', label: 'Empenho de Materiais', data: empenho_materiais },
    { key: 'estoque_materiais_projeto', label: 'Estoque (Projetos)', data: estoque_materiais_projeto },
];

export default function DataExplorer() {
    const [selectedTable, setSelectedTable] = useState<TableKey>('programas_empresa');

    const currentTableData = tablesConfig.find(t => t.key === selectedTable)?.data || [];

    // Pegar as colunas baseadas nas chaves do primeiro objeto
    const columns = currentTableData.length > 0 ? Object.keys(currentTableData[0]) : [];

    const formatCellValue = (value: any) => {
        if (value === null || value === undefined) return '-';
        if (typeof value === 'number') {
            return value.toLocaleString('pt-BR');
        }
        return String(value);
    };

    return (
        <div className="flex flex-col gap-6 h-[calc(100vh-128px)] overflow-hidden">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shrink-0">
                <div className="flex items-start gap-4">
                    <div className="p-3 bg-indigo-100 text-indigo-700 rounded-xl shrink-0">
                        <DatabaseIcon size={28} />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Base de Dados SIATT</h1>
                        <p className="text-gray-500 mt-1">Navegue pelas diferentes tabelas que alimentam o dashboard.</p>
                    </div>
                </div>

                <label className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg font-medium shadow-sm transition-colors cursor-pointer shrink-0">
                    <Upload size={18} />
                    <span>Importar Excel</span>
                    <input type="file" accept=".xlsx, .xls, .csv" className="hidden" onChange={(e) => {
                        if (e.target.files && e.target.files.length > 0) {
                            alert(`Arquivo '${e.target.files[0].name}' selecionado com sucesso! (Função Mockada para demonstração)`);
                        }
                    }} />
                </label>
            </div>

            {/* Abas com scroll horizontal para manter layout responsivo */}
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-gray-300 shrink-0">
                {tablesConfig.map((table) => (
                    <button
                        key={table.key}
                        onClick={() => setSelectedTable(table.key)}
                        className={`px-4 py-2 font-medium text-sm rounded-lg whitespace-nowrap transition-colors shrink-0 ${selectedTable === table.key
                            ? 'bg-indigo-600 text-white shadow-sm'
                            : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50 hover:text-indigo-600'
                            }`}
                    >
                        {table.label}
                    </button>
                ))}
            </div>

            {/* Container da Tabela com Scroll isolado */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col flex-1 min-h-0">
                <div className="p-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center shrink-0">
                    <h2 className="font-semibold text-gray-800 flex items-center gap-2">
                        Exibindo a tabela: <span className="text-indigo-600">{tablesConfig.find(t => t.key === selectedTable)?.label}</span>
                    </h2>
                    <span className="text-xs font-medium text-gray-500 bg-gray-200 px-2 py-1 rounded-full shrink-0">
                        {currentTableData.length} registros
                    </span>
                </div>

                <div className="overflow-auto flex-1 min-h-0 relative">
                    {currentTableData.length > 0 ? (
                        <table className="w-full text-left border-collapse">
                            <thead className="sticky top-0 bg-gray-50 shadow-sm z-10 border-b border-gray-200">
                                <tr>
                                    {columns.map((col) => (
                                        <th key={col} className="px-6 py-4 text-xs font-semibold text-gray-600 uppercase tracking-wider bg-gray-50">
                                            {col.replace(/_/g, ' ')}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {currentTableData.map((row, idx) => (
                                    <tr key={idx} className="hover:bg-gray-50/50 transition-colors">
                                        {columns.map((col) => (
                                            <td key={col} className="px-6 py-4 text-sm text-gray-700 whitespace-nowrap">
                                                {formatCellValue(row[col])}
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    ) : (
                        <div className="p-8 text-center text-gray-500">
                            Nenhum registro encontrado nesta tabela.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

import { useState } from 'react';
import {
    dim_programa,
    dim_projeto,
    dim_tarefa,
    fato_tarefa,
    dim_fornecedor,
    dim_material,
    dim_solicitacao,
    fato_compra,
    ext_compras_projeto,
    fato_empenho,
    ext_estoque_materiais_projeto,
    dim_data
} from '../data/mockData';
import { Database as DatabaseIcon, Upload } from 'lucide-react';

type TableKey = 'dim_programa' | 'dim_projeto' | 'dim_tarefa' | 'fato_tarefa' | 'dim_fornecedor' | 'dim_material' | 'dim_solicitacao' | 'fato_compra' | 'ext_compras_projeto' | 'fato_empenho' | 'ext_estoque_materiais_projeto' | 'dim_data';

const tablesConfig: { key: TableKey; label: string; data: any[] }[] = [
    { key: 'dim_programa', label: 'Programas (dim_programa)', data: dim_programa },
    { key: 'dim_projeto', label: 'Projetos (dim_projeto)', data: dim_projeto },
    { key: 'dim_tarefa', label: 'Tarefas (dim_tarefa)', data: dim_tarefa },
    { key: 'fato_tarefa', label: 'Horas (fato_tarefa)', data: fato_tarefa },
    { key: 'dim_fornecedor', label: 'Fornecedores (dim_fornecedor)', data: dim_fornecedor },
    { key: 'dim_material', label: 'Materiais (dim_material)', data: dim_material },
    { key: 'dim_solicitacao', label: 'Solicitações (dim_solicitacao)', data: dim_solicitacao },
    { key: 'fato_compra', label: 'Compras (fato_compra)', data: fato_compra },
    { key: 'ext_compras_projeto', label: 'Vínculo Compra/Proj (ext)', data: ext_compras_projeto },
    { key: 'fato_empenho', label: 'Empenho (fato_empenho)', data: fato_empenho },
    { key: 'ext_estoque_materiais_projeto', label: 'Estoque (ext)', data: ext_estoque_materiais_projeto },
    { key: 'dim_data', label: 'Calendário (dim_data)', data: dim_data },
];

export default function DataExplorer() {
    const [selectedTable, setSelectedTable] = useState<TableKey>('dim_programa');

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

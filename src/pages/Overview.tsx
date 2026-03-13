import { useState, useMemo } from 'react';
import {
    programas_empresa,
    projetos_programas,
    pedidos_compra,
    tempo_tarefas,
    estoque_materiais_projeto,
    empenho_materiais,
    compras_projeto,
    tarefas_projeto,
    materiais_engenharia_eletronica
} from '../data/mockData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend, AreaChart, Area } from 'recharts';
import { DollarSign, Layers, Filter, Calendar, TrendingUp, Package, FileText } from 'lucide-react';

export default function Overview() {
    const [selectedProgramId, setSelectedProgramId] = useState<string>('all');

    // Estados para o Range do Gráfico de Linha do Tempo
    const [chartEndDate, setChartEndDate] = useState<string>(() => {
        const d = new Date('2026-12-31');
        return d.toISOString().split('T')[0];
    });
    const [chartStartDate, setChartStartDate] = useState<string>(() => {
        const d = new Date('2024-01-01');
        return d.toISOString().split('T')[0];
    });

    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
    };

    const DOLAR_QUOTATION = 5.20;
    const HOUR_COST = 150.00; // Custo médio fictício por hora trabalhada

    // Filtragem
    const filteredProjects = selectedProgramId === 'all'
        ? projetos_programas
        : projetos_programas.filter(p => p.programa_id === Number(selectedProgramId));

    const filteredProjectIds = filteredProjects.map(p => p.id);

    // Cálculos Gerais Mapeados (por projeto)
    const validComprasProjeto = compras_projeto.filter(cp => 
        selectedProgramId === 'all' || filteredProjectIds.includes(cp.projeto_id)
    );

    const validTarefas = tarefas_projeto.filter(t => 
        selectedProgramId === 'all' || filteredProjectIds.includes(t.projeto_id)
    );
    const validTarefasIds = validTarefas.map(t => t.id);

    const validTempoTarefas = tempo_tarefas.filter(tt => validTarefasIds.includes(tt.tarefa_id));

    const validEstoque = estoque_materiais_projeto.filter(e => 
        selectedProgramId === 'all' || filteredProjectIds.includes(e.projeto_id)
    );

    const validEmpenho = empenho_materiais.filter(em => 
        selectedProgramId === 'all' || filteredProjectIds.includes(em.projeto_id)
    );

    // KPIs
    const totalComprasValor = validComprasProjeto.reduce((acc, cp) => acc + (cp.valor_alocado || 0), 0);
    const totalHorasValor = validTempoTarefas.reduce((acc, tt) => acc + ((tt.horas_trabalhadas || 0) * HOUR_COST), 0);
    const totalDesembolso = totalComprasValor + totalHorasValor;

    const totalInventoryValue = validEstoque.reduce((acc, est) => {
        const mat = materiais_engenharia_eletronica.find(m => m.id === est.material_id);
        const unitCostBrl = (mat?.custo_estimado_usd || 0) * DOLAR_QUOTATION;
        return acc + ((est.quantidade || 0) * unitCostBrl);
    }, 0);

    const totalCommitmentValue = validEmpenho.reduce((acc, emp) => {
        const mat = materiais_engenharia_eletronica.find(m => m.id === emp.material_id);
        const unitCostBrl = (mat?.custo_estimado_usd || 0) * DOLAR_QUOTATION;
        return acc + ((emp.quantidade_empenhada || 0) * unitCostBrl);
    }, 0);


    // Gráfico Custo por Programa
    const chartPrograms = selectedProgramId === 'all' ? programas_empresa : programas_empresa.filter(p => p.id === Number(selectedProgramId));
    const programCosts = chartPrograms.map(prog => {
        const progProjectsIds = projetos_programas.filter(p => p.programa_id === prog.id).map(p => p.id);
        
        const compras = compras_projeto
            .filter(cp => progProjectsIds.includes(cp.projeto_id))
            .reduce((acc, cp) => acc + (cp.valor_alocado || 0), 0);
            
        const progTasksIds = tarefas_projeto.filter(t => progProjectsIds.includes(t.projeto_id)).map(t => t.id);
        const esforco = tempo_tarefas
            .filter(tt => progTasksIds.includes(tt.tarefa_id))
            .reduce((acc, tt) => acc + ((tt.horas_trabalhadas || 0) * HOUR_COST), 0);

        return {
            name: prog.codigo_programa || 'Unknown',
            Compras: compras,
            Esforco: esforco,
            Total: compras + esforco
        };
    }).filter(pc => pc.Total > 0);

    // Gráfico Pizza (Distribuição do Estoque por Categoria do Material)
    const inventoryCategories = validEstoque.reduce((acc: any, est) => {
        const mat = materiais_engenharia_eletronica.find(m => m.id === est.material_id);
        if (mat) {
            const val = (est.quantidade || 0) * (mat.custo_estimado_usd || 0) * DOLAR_QUOTATION;
            const cat = mat.categoria || 'Outros';
            acc[cat] = (acc[cat] || 0) + val;
        }
        return acc;
    }, {});

    const pieData = Object.keys(inventoryCategories).map(key => ({
        name: key,
        value: inventoryCategories[key]
    })).filter(x => x.value > 0);

    const inventoryCategoriesDetail = Object.keys(inventoryCategories).map(key => {
        return {
            category: key,
            value: inventoryCategories[key],
            quantity: validEstoque.filter(e => {
                const mat = materiais_engenharia_eletronica.find(m => m.id === e.material_id);
                return (mat?.categoria === key) || (!mat?.categoria && key === 'Outros');
            }).reduce((acc, e) => acc + (e.quantidade || 0), 0)
        };
    }).sort((a, b) => b.value - a.value);

    // --- Processamento Gráfico de Linha do Tempo (Evolução de Gastos Diários/Mensais) ---
    const evolutionData = useMemo(() => {
        const dateMap: { [key: string]: { date: string, compras: number, horas: number, total: number } } = {};

        // Agrupar por mes-ano para não ficar gigante
        validComprasProjeto.forEach(cp => {
            const pedido = pedidos_compra.find(p => p.id === cp.pedido_compra_id);
            if (pedido && pedido.data_emissao) {
                // Pegar apenas "YYYY-MM"
                const dateKey = pedido.data_emissao.substring(0, 7) + '-01'; 
                if (dateKey >= chartStartDate && dateKey <= chartEndDate) {
                    if (!dateMap[dateKey]) dateMap[dateKey] = { date: dateKey, compras: 0, horas: 0, total: 0 };
                    dateMap[dateKey].compras += (cp.valor_alocado || 0);
                    dateMap[dateKey].total += (cp.valor_alocado || 0);
                }
            }
        });

        validTempoTarefas.forEach(tt => {
            if (tt.data) {
                const dateKey = tt.data.substring(0, 7) + '-01';
                if (dateKey >= chartStartDate && dateKey <= chartEndDate) {
                    const cost = (tt.horas_trabalhadas || 0) * HOUR_COST;
                    if (!dateMap[dateKey]) dateMap[dateKey] = { date: dateKey, compras: 0, horas: 0, total: 0 };
                    dateMap[dateKey].horas += cost;
                    dateMap[dateKey].total += cost;
                }
            }
        });

        return Object.values(dateMap).sort((a, b) => a.date.localeCompare(b.date));
    }, [validComprasProjeto, validTempoTarefas, chartStartDate, chartEndDate]);


    const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

    return (
        <div className="space-y-8 pb-10">
            {/* Header & Filtros */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Visão Geral Estratégica</h1>
                    <p className="text-gray-500 mt-1">Acompanhamento consolidado de programas e projetos institucionais.</p>
                </div>

                <div className="flex items-center space-x-3">
                    <div className="flex items-center bg-gray-50 border border-gray-200 rounded-lg px-3 py-2">
                        <Filter size={18} className="text-gray-400 mr-2" />
                        <select
                            className="bg-transparent border-none text-sm font-medium text-gray-700 focus:ring-0 outline-none cursor-pointer"
                            value={selectedProgramId}
                            onChange={(e) => setSelectedProgramId(e.target.value)}
                        >
                            <option value="all">Todos os Programas</option>
                            {programas_empresa.map(prog => (
                                <option key={prog.id} value={prog.id || ''}>{prog.codigo_programa} - {prog.nome_programa}</option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            {/* KPIs */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <KPI
                    title="Custo Estimado Realizado"
                    value={formatCurrency(totalDesembolso)}
                    icon={<DollarSign className="text-emerald-600" size={28} />}
                    bgColor="bg-emerald-100"
                />
                <KPI
                    title="Desembolsos (Compras)"
                    value={formatCurrency(totalComprasValor)}
                    icon={<Layers className="text-blue-600" size={28} />}
                    bgColor="bg-blue-100"
                />
                <KPI
                    title="Valor em Estoque"
                    value={formatCurrency(totalInventoryValue)}
                    icon={<Package className="text-amber-600" size={28} />}
                    bgColor="bg-amber-100"
                />
                <KPI
                    title="Valor Empenhado"
                    value={formatCurrency(totalCommitmentValue)}
                    icon={<FileText className="text-purple-600" size={28} />}
                    bgColor="bg-purple-100"
                />
            </div>

            {/* Gráfico de Linha do Tempo (Full Width) */}
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm transition-colors duration-300">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                    <div>
                        <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                            <TrendingUp className="w-5 h-5 text-blue-600" />
                            Evolução Temporal de Pedidos e Horas (Por Mês)
                        </h3>
                        <p className="text-sm text-gray-500">Acompanhamento consolidado do desembolso no tempo</p>
                    </div>

                    <div className="flex items-center gap-2 bg-gray-50 p-2 rounded-lg border border-gray-200">
                        <Calendar className="w-4 h-4 text-gray-500 ml-1" />
                        <div className="flex items-center gap-2 px-1">
                            <input
                                type="date"
                                value={chartStartDate}
                                onChange={(e) => setChartStartDate(e.target.value)}
                                className="bg-transparent text-sm font-medium text-gray-700 border-none p-0 focus:ring-0 w-[110px]"
                            />
                            <span className="text-xs uppercase font-bold text-gray-400">até</span>
                            <input
                                type="date"
                                value={chartEndDate}
                                onChange={(e) => setChartEndDate(e.target.value)}
                                className="bg-transparent text-sm font-medium text-gray-700 border-none p-0 focus:ring-0 w-[110px]"
                            />
                        </div>
                    </div>
                </div>

                <div className="h-[350px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={evolutionData} margin={{ top: 10, right: 10, left: 20, bottom: 0 }}>
                            <defs>
                                <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                            <XAxis
                                dataKey="date"
                                fontSize={12}
                                tickFormatter={(val) => {
                                    const parts = val.split('-');
                                    return `${parts[1]}/${parts[0]}`;
                                }}
                                stroke="#6B7280"
                                tickLine={false}
                                axisLine={false}
                            />
                            <YAxis
                                fontSize={12}
                                stroke="#6B7280"
                                tickFormatter={(v) => `R$ ${v / 1000}k`}
                                tickLine={false}
                                axisLine={false}
                            />
                            <Tooltip
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                                labelFormatter={(val) => {
                                    const parts = val.split('-');
                                    return `${parts[1]}/${parts[0]}`; // MM/YYYY
                                }}
                                formatter={(value: any, name: string | undefined) => [
                                    formatCurrency(Number(value)),
                                    name === 'total' ? 'Custo Total' : name === 'compras' ? 'Pedidos de Compra' : 'Esforço Técnico'
                                ]}
                            />
                            <Area
                                type="monotone"
                                dataKey="total"
                                stroke="#3b82f6"
                                strokeWidth={3}
                                fillOpacity={1}
                                fill="url(#colorTotal)"
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Gráficos Menores */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Gráfico de Barras - Custo por Programa */}
                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col">
                    <div className="mb-6">
                        <h2 className="text-lg font-semibold text-gray-800">Custo Total por Programa</h2>
                        <p className="text-sm text-gray-500">Comparativo entre Pedidos de Compra e Custo de Hora (R$ 150/h)</p>
                    </div>
                    <div className="h-80 w-full mt-auto">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={programCosts} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} tickFormatter={(value) => `R$ ${value / 1000}k`} />
                                <Tooltip
                                    formatter={(value: any) => formatCurrency(Number(value))}
                                    cursor={{ fill: '#F3F4F6' }}
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                                />
                                <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                                <Bar dataKey="Compras" stackId="a" fill="#3B82F6" radius={[0, 0, 4, 4]} />
                                <Bar dataKey="Esforco" stackId="a" fill="#10B981" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Gráfico de Pizza - Categorias de Materiais */}
                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col">
                    <div className="mb-6">
                        <h2 className="text-lg font-semibold text-gray-800">Distribuição Financeira do Estoque</h2>
                        <p className="text-sm text-gray-500">Valor USD convertido para R$ alocado por categoria</p>
                    </div>
                    <div className="h-80 w-full mt-auto">
                        {pieData.length > 0 ? (
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={pieData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={80}
                                        outerRadius={120}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {pieData.map((_entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        formatter={(value: any) => formatCurrency(Number(value))}
                                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                                    />
                                    <Legend iconType="circle" />
                                </PieChart>
                            </ResponsiveContainer>
                        ) : (
                            <div className="flex h-full items-center justify-center text-gray-400">
                                Sem dados de estoque para o filtro.
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Tabela de Detalhamento do Estoque em Valores */}
            {inventoryCategoriesDetail.length > 0 && (
                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm mt-8">
                    <h2 className="text-lg font-semibold text-gray-800 mb-1">Detalhamento Financeiro do Estoque</h2>
                    <p className="text-sm text-gray-500 mb-6">Quebra dos valores do Estoque Físico alocado por categoria de material</p>
                    
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm whitespace-nowrap">
                            <thead className="bg-gray-50 text-gray-500 font-medium border-b border-gray-200">
                                <tr>
                                    <th className="px-6 py-4">Categoria</th>
                                    <th className="px-6 py-4 text-right">Qtd Itens</th>
                                    <th className="px-6 py-4 text-right">Valor Total</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {inventoryCategoriesDetail.map(detail => (
                                    <tr key={detail.category} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 text-gray-900 font-medium">{detail.category}</td>
                                        <td className="px-6 py-4 text-right text-gray-600">{detail.quantity} un.</td>
                                        <td className="px-6 py-4 text-right text-emerald-700 font-medium">{formatCurrency(detail.value)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
}

function KPI({ title, value, icon, bgColor }: { title: string, value: string, icon: React.ReactNode, bgColor: string }) {
    return (
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-center space-y-4 hover:shadow-md transition-shadow">
            <div className="flex items-center space-x-4">
                <div className={`p-4 rounded-xl ${bgColor}`}>
                    {icon}
                </div>
                <p className="text-sm font-medium text-gray-500 leading-tight flex-1">{title}</p>
            </div>
            <div>
                <p className="text-2xl sm:text-3xl font-bold text-gray-900 truncate">{value}</p>
            </div>
        </div>
    );
}

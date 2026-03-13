import { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, Search, MessageCircle } from 'lucide-react';
import clsx from 'clsx';

export default function Help() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);
    const [searchQuery, setSearchQuery] = useState('');

    const faqs = [
        {
            question: "Como o Custo Realizado é calculado?",
            answer: "O custo realizado exibido na Visão Geral é a soma automática de todos os gastos com 'Materiais' de um projeto e das multiplicações de 'Horas Técnicas Reportadas' pelo 'Custo por Hora' dos profissionais alocados."
        },
        {
            question: "Posso exportar os gráficos do dashboard?",
            answer: "No momento, a funcionalidade de exportação direta (PDF/Excel) está em desenvolvimento. Entretanto, você pode utilizar as opções de impressão do navegador ou tirar screenshots dos relatórios consolidados."
        },
        {
            question: "Como adiciono um novo projeto ou programa?",
            answer: "Na aba 'Projetos' existe um botão azul '+ Novo Projeto' no canto superior direito. Ao clicar, um formulário será aberto para você preencher com nome, programa, datas e orçamento planejado."
        },
        {
            question: "Os filtros da evolução temporal salvam minhas preferências?",
            answer: "O Range de Datas (Evolução Temporal) inicia por padrão exibindo os últimos 2 meses para dar contexto visual, mas no momento a alteração dessas datas não é salva permanentemente após o reload da página."
        },
        {
            question: "Onde configuro alertas de estouro de orçamento?",
            answer: "Basta ir na aba de 'Configurações' no menu lateral e selecionar 'Notificações'. Lá você pode marcar a opção para receber alertas de orçamento via e-mail corporativo."
        }
    ];

    const filteredFaqs = faqs.filter(faq =>
        faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const toggleAccordion = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="space-y-6 max-w-4xl mx-auto pb-10">

            <div className="bg-blue-600 rounded-2xl p-8 text-white shadow-md relative overflow-hidden">
                <div className="relative z-10">
                    <h1 className="text-3xl font-bold mb-2">Central de Ajuda</h1>
                    <p className="text-blue-100 max-w-xl">
                        Encontre respostas rápidas para as dúvidas mais comuns sobre o funcionamento e cálculo de custos no Dashboard.
                    </p>

                    <div className="mt-6 relative max-w-lg">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="text"
                            placeholder="Buscar uma dúvida..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 bg-white text-gray-900 rounded-xl focus:ring-4 focus:ring-blue-400/50 outline-none shadow-sm"
                        />
                    </div>
                </div>
                {/* Decorative blob */}
                <HelpCircle className="absolute right-[-20px] top-[-20px] text-blue-500 opacity-30 h-64 w-64 rotate-12" />
            </div>

            <div className="mt-8">
                <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                    <MessageCircle className="mr-2 text-blue-600" size={24} />
                    Perguntas Frequentes (FAQ)
                </h2>

                <div className="space-y-4">
                    {filteredFaqs.length > 0 ? (
                        filteredFaqs.map((faq, index) => {
                            const isOpen = openIndex === index;
                            return (
                                <div
                                    key={index}
                                    className={clsx(
                                        "bg-white rounded-xl border transition-all duration-200 overflow-hidden",
                                        isOpen ? "border-blue-200 shadow-md ring-1 ring-blue-100" : "border-gray-200 shadow-sm hover:border-gray-300"
                                    )}
                                >
                                    <button
                                        onClick={() => toggleAccordion(index)}
                                        className="w-full flex items-center justify-between p-5 text-left bg-white outline-none"
                                    >
                                        <span className={clsx("font-semibold text-lg", isOpen ? "text-blue-700" : "text-gray-800")}>
                                            {faq.question}
                                        </span>
                                        <span className="ml-4 flex-shrink-0 text-gray-400">
                                            {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                                        </span>
                                    </button>

                                    <div
                                        className={clsx(
                                            "transition-all duration-300 ease-in-out",
                                            isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                                        )}
                                    >
                                        <div className="p-5 pt-0 text-gray-600 leading-relaxed border-t border-gray-50 bg-gray-50/50">
                                            {faq.answer}
                                        </div>
                                    </div>
                                </div>
                            );
                        })
                    ) : (
                        <div className="text-center py-10 bg-white rounded-xl border border-gray-200 border-dashed">
                            <p className="text-gray-500">Nenhum resultado encontrado para "{searchQuery}".</p>
                        </div>
                    )}
                </div>
            </div>

            <div className="mt-10 bg-gray-50 rounded-xl p-6 text-center border border-gray-200">
                <p className="text-gray-800 font-medium mb-2">Ainda precisa de ajuda?</p>
                <p className="text-gray-500 text-sm mb-4">Entre em contato com o suporte técnico através do portal da infraestrutura.</p>
                <button className="bg-white border border-gray-300 text-gray-700 hover:bg-gray-100 px-6 py-2 rounded-lg font-medium transition-colors shadow-sm">
                    Falar com Suporte
                </button>
            </div>

        </div>
    );
}

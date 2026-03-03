import { useContext, useState } from "react";
import { RoutineContext } from "../context/RoutineContext";

export function HistoryContacts() {
    const { contacts } = useContext(RoutineContext);
    const [filterName, setFilterName] = useState("");
    const [filterDate, setFilterDate] = useState("");
    const [filterStatus, setFilterStatus] = useState("todos");

    // Lógica de filtro e agregação de dias
    const filteredContacts = contacts.filter(contact => {
        const matchName = contact.name?.toLowerCase().includes(filterName.toLowerCase());
        const matchDate = filterDate ? contact.date === filterDate : true;
        const matchStatus = filterStatus === "todos" ? true : contact.relationship === filterStatus;
        return matchName && matchDate && matchStatus;
    });

    // Agrupar por data para exibição cronológica reversa
    const groupedContacts = filteredContacts.reduce((acc, contact) => {
        const date = contact.date || 'Desconhecida';
        if (!acc[date]) acc[date] = [];
        acc[date].push(contact);
        return acc;
    }, {});

    // Ordenar as datas decrescentemente
    const sortedDates = Object.keys(groupedContacts).sort((a, b) => new Date(b) - new Date(a));

    return (
        <div className="h-full bg-slate-50 p-6 md:p-8 overflow-y-auto w-full">
            <header className="mb-8">
                <h1 className="text-2xl font-bold text-slate-800">Histórico de Ligações/Atendimentos</h1>
                <p className="text-slate-500 mt-1">Acompanhamento consolidado de todos os contatos realizados.</p>
            </header>

            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 mb-6 flex flex-wrap gap-4 items-end">
                <div className="flex-1 min-w-[200px]">
                    <label className="block text-xs font-medium text-slate-500 mb-1">Buscar por Nome</label>
                    <input
                        type="text"
                        placeholder="Nome do parceiro..."
                        value={filterName}
                        onChange={(e) => setFilterName(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-brand-green"
                    />
                </div>
                <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1">Filtrar por Data</label>
                    <input
                        type="date"
                        value={filterDate}
                        onChange={(e) => setFilterDate(e.target.value)}
                        className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-brand-green"
                    />
                </div>
                <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1">Status de Relacionamento</label>
                    <select
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                        className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-brand-green"
                    >
                        <option value="todos">Todos</option>
                        <option value="Bom">Bom</option>
                        <option value="Morno">Morno</option>
                        <option value="Atenção">Atenção</option>
                    </select>
                </div>
                <button
                    onClick={() => { setFilterDate(''); setFilterName(''); setFilterStatus('todos'); }}
                    className="px-4 py-2 text-sm font-medium text-slate-500 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors border border-slate-200"
                >
                    Limpar
                </button>
            </div>

            <div className="space-y-8">
                {sortedDates.length === 0 ? (
                    <div className="text-center py-10 text-slate-400 bg-white rounded-xl shadow-sm border border-slate-200">
                        Nenhum registro encontrado com estes filtros.
                    </div>
                ) : (
                    sortedDates.map(date => (
                        <div key={date} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                            <div className="bg-slate-50 px-5 py-3 border-b border-slate-200 font-medium text-slate-700">
                                {date}
                            </div>
                            <ul className="divide-y divide-slate-100">
                                {groupedContacts[date].map(contact => (
                                    <li key={contact.id} className="p-5 flex items-start gap-4 hover:bg-slate-50/50 transition-colors">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-3 mb-1">
                                                <h3 className="font-semibold text-slate-800 text-lg">{contact.name}</h3>
                                                <span className="text-xs font-medium bg-slate-100 text-slate-600 px-2.5 py-1 rounded-md">
                                                    {contact.type}
                                                </span>
                                                <span className={`text-xs font-bold px-2.5 py-1 rounded-md ${contact.relationship === 'Bom' ? 'bg-emerald-100 text-emerald-700' :
                                                    contact.relationship === 'Morno' ? 'bg-amber-100 text-amber-700' :
                                                        'bg-rose-100 text-rose-700'
                                                    }`}>
                                                    {contact.relationship}
                                                </span>
                                            </div>
                                            {contact.observation && (
                                                <p className="text-sm text-slate-500 mt-2 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                                                    {contact.observation}
                                                </p>
                                            )}
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

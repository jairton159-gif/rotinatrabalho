import { useState, useContext } from 'react';
import { RoutineContext } from '../../context/RoutineContext';

export function DispatchList() {
    const { dispatches, addDispatch, today } = useContext(RoutineContext);
    const [type, setType] = useState('Oferta Especial');
    const [audience, setAudience] = useState('both');
    const [observation, setObservation] = useState('');

    const todayDispatches = dispatches.filter(d => d.date === today);

    const handleAdd = async (e) => {
        e.preventDefault();
        if (!type.trim()) return;

        await addDispatch({
            id: crypto.randomUUID(),
            type, audience, observation,
            date: today
        });

        setObservation('');
    };

    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 h-full">
            <h3 className="font-bold text-slate-800 mb-4 flex items-center justify-between">
                Disparos Diários
                <span className="bg-indigo-500 text-white text-xs px-2 py-1 rounded-full">{todayDispatches.length} hoje</span>
            </h3>

            <form onSubmit={handleAdd} className="flex flex-col gap-3 mb-6">
                <input
                    type="text" required placeholder="Tipo de disparo (Ex: Promoção VIP)"
                    value={type} onChange={e => setType(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm outline-none focus:border-indigo-500"
                />
                <select value={audience} onChange={e => setAudience(e.target.value)} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm">
                    <option value="both">Ambos (Ativos e Inativos)</option>
                    <option value="active">Apenas Ativos</option>
                    <option value="inactive">Apenas Inativos</option>
                </select>
                <textarea
                    placeholder="Observação (opcional)" rows={2}
                    value={observation} onChange={e => setObservation(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm outline-none focus:border-indigo-500"
                ></textarea>
                <button type="submit" className="w-full py-2 bg-indigo-500 hover:bg-indigo-600 text-white font-medium rounded-lg text-sm transition-colors">
                    Registrar Disparo
                </button>
            </form>

            <div className="flex flex-col gap-2 overflow-y-auto max-h-[250px] pr-2">
                {todayDispatches.map(d => (
                    <div key={d.id} className="p-3 border border-slate-100 rounded-lg bg-slate-50">
                        <div className="flex justify-between items-start mb-1">
                            <span className="font-medium text-sm text-slate-800">{d.type}</span>
                            <span className="text-[10px] bg-slate-200 text-slate-700 px-2 py-0.5 rounded-full uppercase font-bold">
                                {d.audience === 'both' ? 'Ambos' : d.audience === 'active' ? 'Ativos' : 'Inativos'}
                            </span>
                        </div>
                        {d.observation && <p className="text-xs text-slate-500 mt-1">{d.observation}</p>}
                    </div>
                ))}
                {todayDispatches.length === 0 && <p className="text-xs text-slate-400 text-center py-4">Nenhum disparo registrado hoje.</p>}
            </div>
        </div>
    );
}

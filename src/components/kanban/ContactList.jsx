import { useState, useContext } from 'react';
import { RoutineContext } from '../../context/RoutineContext';

export function ContactList({ blockType }) {
    const { contacts, addContact, today } = useContext(RoutineContext);
    const [name, setName] = useState('');
    const [type, setType] = useState('active');
    const [relationship, setRelationship] = useState('good');
    const [observation, setObservation] = useState('');

    const blockContacts = contacts.filter(c => c.block === blockType && c.date === today);

    const handleAdd = async (e) => {
        e.preventDefault();
        if (!name.trim()) return;

        await addContact({
            id: crypto.randomUUID(),
            name, type, relationship, observation,
            block: blockType,
            date: today
        });

        setName('');
        setObservation('');
        setType('active');
        setRelationship('good');
    };

    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 h-full">
            <h3 className="font-bold text-slate-800 mb-4 flex items-center justify-between">
                Registro de Contatos
                <span className="bg-brand-dark text-white text-xs px-2 py-1 rounded-full">{blockContacts.length} hoje</span>
            </h3>

            <form onSubmit={handleAdd} className="flex flex-col gap-3 mb-6">
                <input
                    type="text" required placeholder="Nome do parceiro"
                    value={name} onChange={e => setName(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm outline-none focus:border-brand-green"
                />
                <div className="flex gap-2">
                    <select value={type} onChange={e => setType(e.target.value)} className="flex-1 px-3 py-2 border border-slate-200 rounded-lg text-sm">
                        <option value="active">Ativo</option>
                        <option value="inactive">Inativo</option>
                    </select>
                    <select value={relationship} onChange={e => setRelationship(e.target.value)} className="flex-1 px-3 py-2 border border-slate-200 rounded-lg text-sm">
                        <option value="good">Bom</option>
                        <option value="warm">Morno</option>
                        <option value="attention">Atenção</option>
                    </select>
                </div>
                <textarea
                    placeholder="Observação (opcional)" rows={2}
                    value={observation} onChange={e => setObservation(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm outline-none focus:border-brand-green"
                ></textarea>
                <button type="submit" className="w-full py-2 bg-brand-green hover:bg-emerald-600 text-white font-medium rounded-lg text-sm transition-colors">
                    Registrar Contato
                </button>
            </form>

            <div className="flex flex-col gap-2 overflow-y-auto max-h-[250px] pr-2">
                {blockContacts.map(c => (
                    <div key={c.id} className="p-3 border border-slate-100 rounded-lg bg-slate-50">
                        <div className="flex justify-between items-start mb-1">
                            <span className="font-medium text-sm text-slate-800">{c.name}</span>
                            <span className={`text-[10px] px-2 py-0.5 rounded-full uppercase font-bold 
                ${c.relationship === 'good' ? 'bg-green-100 text-green-700' :
                                    c.relationship === 'warm' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>
                                {c.relationship}
                            </span>
                        </div>
                        {c.observation && <p className="text-xs text-slate-500 mt-1">{c.observation}</p>}
                    </div>
                ))}
                {blockContacts.length === 0 && <p className="text-xs text-slate-400 text-center py-4">Nenhum contato registrado neste bloco hoje.</p>}
            </div>
        </div>
    );
}

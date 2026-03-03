import { useState, useContext, useMemo } from 'react';
import { RoutineContext } from '../context/RoutineContext';
import { Plus, Edit2, CheckCircle2, Circle } from 'lucide-react';

export function CrmArea() {
  const { demands, addDemand, updateDemand } = useContext(RoutineContext);
  const [filter, setFilter] = useState('open'); // open, completed, all

  // Form state
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [nextAction, setNextAction] = useState('');

  // Advanced Filters state
  const [filterDate, setFilterDate] = useState('');

  // Edit state
  const [editingId, setEditingId] = useState(null);

  const filteredDemands = useMemo(() => {
    let result = filter === 'all' ? demands : demands.filter(d => d.status === filter);

    // Apply date filter if set
    if (filterDate) {
      // Find beginning and end of the selected date to match timestamps
      const startOfDay = new Date(`${filterDate}T00:00:00`).getTime();
      const endOfDay = new Date(`${filterDate}T23:59:59`).getTime();

      result = result.filter(d => d.createdAt && d.createdAt >= startOfDay && d.createdAt <= endOfDay);
    }

    // Sort reverse chronological
    return result.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  }, [demands, filter, filterDate]);

  const handleAddOrEdit = async (e) => {
    e.preventDefault();
    if (!description.trim()) return;

    if (editingId) {
      const demand = demands.find(d => d.id === editingId);
      if (demand) {
        await updateDemand({ ...demand, description, priority, nextAction });
      }
      setEditingId(null);
    } else {
      await addDemand({
        id: crypto.randomUUID(),
        description,
        priority,
        nextAction,
        status: 'open',
        createdAt: Date.now()
      });
    }

    setDescription('');
    setNextAction('');
    setPriority('medium');
  };

  const handleEditClick = (d) => {
    setEditingId(d.id);
    setDescription(d.description);
    setPriority(d.priority);
    setNextAction(d.nextAction);
  };

  const toggleStatus = async (d) => {
    const newStatus = d.status === 'open' ? 'completed' : 'open';
    await updateDemand({ ...d, status: newStatus });
  };

  const getPriorityColor = (p) => {
    if (p === 'low') return 'bg-brand-green text-white';
    if (p === 'medium') return 'bg-brand-yellow text-white';
    if (p === 'high') return 'bg-brand-red text-white';
    return 'bg-slate-200 text-slate-800';
  };

  return (
    <div className="p-8 h-full flex flex-col max-w-5xl mx-auto">
      <div className="flex justify-between items-end mb-8 flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 mb-2">CRM de Pendências</h1>
          <p className="text-slate-500">Gerenciamento contínuo de projetos e demandas maiores.</p>
        </div>

        <div className="flex flex-col gap-2 w-full md:w-auto">
          <div className="flex gap-2">
            {['open', 'completed', 'all'].map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === f ? 'bg-brand-dark text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                  }`}
              >
                {f === 'open' ? 'Em Aberto' : f === 'completed' ? 'Concluídos' : 'Todos'}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-slate-500">Criando em:</span>
            <input
              type="date"
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
              className="bg-white border text-slate-600 border-slate-200 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-brand-green w-full"
            />
            {filterDate && (
              <button onClick={() => setFilterDate('')} className="text-xs text-brand-red bg-rose-50 px-2 py-1 rounded-md font-medium hover:bg-rose-100">
                Limpar
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 mb-8">
        <h3 className="font-bold text-slate-800 mb-4">{editingId ? 'Editar Demanda' : 'Nova Demanda'}</h3>
        <form onSubmit={handleAddOrEdit} className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-2">
            <input
              type="text" required placeholder="Descrição da demanda..."
              value={description} onChange={e => setDescription(e.target.value)}
              className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm outline-none focus:border-brand-dark"
            />
          </div>
          <div>
            <select value={priority} onChange={e => setPriority(e.target.value)} className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm bg-white outline-none">
              <option value="low">Prioridade: Baixa</option>
              <option value="medium">Prioridade: Média</option>
              <option value="high">Prioridade: Alta</option>
            </select>
          </div>
          <div className="md:col-span-2">
            <input
              type="text" placeholder="Próxima ação mapeada..."
              value={nextAction} onChange={e => setNextAction(e.target.value)}
              className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm outline-none focus:border-brand-dark"
            />
          </div>
          <div className="flex gap-2 md:col-start-4">
            {editingId && (
              <button type="button" onClick={() => { setEditingId(null); setDescription(''); setNextAction(''); }} className="flex-1 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-lg text-sm transition-colors">
                Cancelar
              </button>
            )}
            <button type="submit" className={`flex-1 py-2 font-medium rounded-lg text-sm transition-colors text-white ${editingId ? 'bg-blue-600 hover:bg-blue-700' : 'bg-brand-dark hover:bg-slate-800'}`}>
              {editingId ? 'Salvar' : 'Criar Demanda'}
            </button>
          </div>
        </form>
      </div>

      <div className="flex-1 bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col">
        <div className="overflow-y-auto p-2 flex-1">
          {filteredDemands.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-400">
              <p>Nenhuma demanda encontrada para este filtro.</p>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              {filteredDemands.map(d => (
                <div key={d.id} className={`p-4 rounded-xl border flex gap-4 items-start transition-colors ${d.status === 'completed' ? 'bg-slate-50 border-slate-100 opacity-75' : 'bg-white border-slate-200'}`}>
                  <button onClick={() => toggleStatus(d)} className="mt-1 text-slate-400 hover:text-brand-green transition-colors">
                    {d.status === 'completed' ? <CheckCircle2 className="text-brand-green" /> : <Circle />}
                  </button>
                  <div className="flex-1">
                    <p className={`font-medium ${d.status === 'completed' ? 'line-through text-slate-500' : 'text-slate-800'}`}>{d.description}</p>
                    {d.nextAction && (
                      <p className="text-sm text-slate-500 mt-1"><span className="font-medium text-slate-600">Próxima ação:</span> {d.nextAction}</p>
                    )}
                    {d.createdAt && (
                      <p className="text-xs text-slate-400 mt-2">Criado em: {new Date(d.createdAt).toLocaleDateString()}</p>
                    )}
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className={`text-[10px] px-2 py-0.5 rounded-full uppercase font-bold tracking-wider ${getPriorityColor(d.priority)}`}>
                      {d.priority === 'low' ? 'Baixa' : d.priority === 'medium' ? 'Média' : 'Alta'}
                    </span>
                    <button onClick={() => handleEditClick(d)} className="text-slate-400 hover:text-blue-500 transition-colors p-1" title="Editar">
                      <Edit2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

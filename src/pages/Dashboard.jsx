import { useContext } from 'react';
import { RoutineContext } from '../context/RoutineContext';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

export function Dashboard() {
    const { tasks, contacts, dispatches } = useContext(RoutineContext);

    // Tasks Math
    const completedTasks = tasks.filter(t => t.status === 'completed').length;
    const totalTasks = tasks.length;
    const percentDaily = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

    // Contacts Math
    const morningContacts = contacts.filter(c => c.block === 'morning').length;
    const afternoonContacts = contacts.filter(c => c.block === 'afternoon').length;

    const morningGoalMet = morningContacts >= 2;
    const afternoonGoalMet = afternoonContacts >= 2;

    return (
        <div className="p-8 max-w-6xl mx-auto">
            <h1 className="text-3xl font-bold text-slate-800 mb-8">Visão Geral Diária</h1>

            {/* Alertas Visuais Mínimos */}
            <div className="mb-8 flex flex-col gap-3">
                {(!morningGoalMet || !afternoonGoalMet) && (
                    <div className="bg-brand-yellow/10 border border-brand-yellow/20 text-yellow-800 px-4 py-3 rounded-xl flex items-center gap-3">
                        <AlertCircle size={20} className="text-brand-yellow" />
                        <p className="font-medium text-sm">
                            Metas de relacionamento pendentes:
                            {!morningGoalMet && <span className="ml-1 font-bold">Faltam {2 - morningContacts} contatos (Manhã).</span>}
                            {!afternoonGoalMet && <span className="ml-1 font-bold">Faltam {2 - afternoonContacts} contatos (Tarde).</span>}
                        </p>
                    </div>
                )}
                {(morningGoalMet && afternoonGoalMet && totalTasks > 0 && percentDaily === 100) && (
                    <div className="bg-brand-green/10 border border-brand-green/20 text-green-800 px-4 py-3 rounded-xl flex items-center gap-3">
                        <CheckCircle2 size={20} className="text-brand-green" />
                        <p className="font-medium text-sm">Excelente! Todas as metas e tarefas do dia foram atingidas.</p>
                    </div>
                )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 col-span-2">
                    <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-4">Progresso do Dia</h3>
                    <div className="flex items-end gap-4 mb-3">
                        <div className="text-5xl font-bold text-slate-800">{percentDaily}%</div>
                        <div className="text-slate-400 font-medium pb-1">{completedTasks} de {totalTasks} tarefas</div>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                        <div
                            className="bg-brand-green h-3 rounded-full transition-all duration-500"
                            style={{ width: `${percentDaily}%` }}
                        ></div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between">
                    <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-2">Relacionamentos</h3>
                    <div>
                        <div className="flex justify-between items-center mb-1">
                            <span className="text-slate-600 text-sm">Manhã</span>
                            <span className={`font-bold ${morningGoalMet ? 'text-brand-green' : 'text-brand-yellow'}`}>
                                {morningContacts}/2
                            </span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-slate-600 text-sm">Tarde</span>
                            <span className={`font-bold ${afternoonGoalMet ? 'text-brand-green' : 'text-brand-yellow'}`}>
                                {afternoonContacts}/2
                            </span>
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between">
                    <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-2">Disparos (Tarde)</h3>
                    <div className="text-4xl font-bold text-indigo-500 mt-auto">
                        {dispatches.length}
                    </div>
                </div>
            </div>
        </div>
    );
}

import { KanbanBoard } from '../components/kanban/KanbanBoard';
import { ContactList } from '../components/kanban/ContactList';

export function MorningBlock() {
    return (
        <div className="p-8 h-full flex flex-col overflow-y-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-800 mb-2">Bloco da Manhã</h1>
                <p className="text-slate-500">Foco e execução: 08:30 às 11:00</p>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                <div className="xl:col-span-2">
                    <KanbanBoard blockType="morning" />
                </div>
                <div>
                    <ContactList blockType="morning" />
                </div>
            </div>
        </div>
    );
}

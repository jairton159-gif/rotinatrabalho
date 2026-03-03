import { KanbanBoard } from '../components/kanban/KanbanBoard';
import { ContactList } from '../components/kanban/ContactList';
import { DispatchList } from '../components/kanban/DispatchList';

export function AfternoonBlock() {
    return (
        <div className="p-8 h-full flex flex-col overflow-y-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-800 mb-2">Bloco da Tarde</h1>
                <p className="text-slate-500">Reuniões e finalizações: 13:30 às 17:00</p>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">
                <div className="xl:col-span-2">
                    <KanbanBoard blockType="afternoon" />
                </div>
                <div className="flex flex-col gap-6">
                    <ContactList blockType="afternoon" />
                    <DispatchList />
                </div>
            </div>
        </div>
    );
}

import { useState, useContext } from 'react';
import { RoutineContext } from '../../context/RoutineContext';
import { Plus } from 'lucide-react';

export function KanbanBoard({ blockType }) {
    const { tasks, addTask, updateTask, today } = useContext(RoutineContext);
    const [newTaskTitle, setNewTaskTitle] = useState('');

    const blockTasks = tasks.filter(t => t.block === blockType && t.date === today);

    const handleDragStart = (e, taskId) => {
        e.dataTransfer.setData('taskId', taskId);
    };

    const handleDrop = async (e, newStatus) => {
        const taskId = e.dataTransfer.getData('taskId');
        const task = tasks.find(t => t.id === taskId);
        if (task && task.status !== newStatus) {
            const updated = { ...task, status: newStatus };
            await updateTask(updated);
        }
    };

    const allowDrop = (e) => {
        e.preventDefault();
    };

    const handleAddTask = async (e) => {
        e.preventDefault();
        if (!newTaskTitle.trim()) return;
        const newTask = {
            id: crypto.randomUUID(),
            title: newTaskTitle,
            status: 'open',
            block: blockType,
            date: today
        };
        await addTask(newTask);
        setNewTaskTitle('');
    };

    const columns = [
        { id: 'open', title: 'Em Aberto', color: 'bg-slate-100/50' },
        { id: 'in-progress', title: 'Em Andamento', color: 'bg-blue-50/50' },
        { id: 'completed', title: 'Concluído', color: 'bg-green-50/50' },
    ];

    return (
        <div className="flex flex-col gap-4">
            <form onSubmit={handleAddTask} className="flex gap-2">
                <input
                    type="text"
                    placeholder="Nova tarefa..."
                    className="flex-1 px-4 py-2 border border-slate-200 rounded-lg outline-none focus:border-brand-green"
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                />
                <button type="submit" className="bg-brand-dark text-white p-2 rounded-lg hover:bg-slate-800 transition-colors">
                    <Plus size={24} />
                </button>
            </form>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {columns.map(col => (
                    <div
                        key={col.id}
                        onDrop={(e) => handleDrop(e, col.id)}
                        onDragOver={allowDrop}
                        className={`min-h-[300px] p-4 rounded-xl border border-slate-100 ${col.color}`}
                    >
                        <h3 className="font-semibold text-slate-700 mb-4">{col.title} ({blockTasks.filter(t => t.status === col.id).length})</h3>
                        <div className="flex flex-col gap-2">
                            {blockTasks.filter(t => t.status === col.id).map(task => (
                                <div
                                    key={task.id}
                                    draggable
                                    onDragStart={(e) => handleDragStart(e, task.id)}
                                    className="bg-white p-3 rounded-lg shadow-sm border border-slate-200 cursor-move hover:border-brand-green transition-colors"
                                >
                                    <p className={`text-sm ${task.title === 'Acompanhar físicos' ? 'font-bold text-brand-green' : 'text-slate-700'}`}>
                                        {task.title}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

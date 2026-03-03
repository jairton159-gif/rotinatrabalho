import { createContext, useState, useEffect } from "react";
import { dbService } from "../services/db";

export const RoutineContext = createContext();

export const RoutineProvider = ({ children }) => {
    const [tasks, setTasks] = useState([]);
    const [contacts, setContacts] = useState([]);
    const [dispatches, setDispatches] = useState([]);
    const [demands, setDemands] = useState([]);

    const today = new Date().toISOString().split('T')[0];

    useEffect(() => {
        initializeDay();
    }, []);

    const initializeDay = async () => {
        // Busca do banco local pro dia atual
        const todayTasks = await dbService.getAllByDate('tasks', today) || [];
        const todayContacts = await dbService.getAllByDate('contacts', today) || [];
        const todayDispatches = await dbService.getAllByDate('dispatches', today) || [];
        const allDemands = await dbService.getAll('crm_demands') || [];

        // Regra da Segunda-feira (0 = Dom, 1 = Seg)
        if (new Date().getDay() === 1) {
            const hasPhysicals = todayTasks.some(t => t.title === 'Acompanhar físicos');
            if (!hasPhysicals) {
                const newTask = {
                    id: crypto.randomUUID(),
                    title: 'Acompanhar físicos',
                    status: 'open',
                    block: 'morning',
                    date: today
                };
                await dbService.add('tasks', newTask);
                todayTasks.push(newTask);
            }
        }

        // Logica de roll-over: Migração automática para CRM (solicitação via áudio)
        // Tarefas não concluídas do dia anterior vão para o CRM de Pendências automaticamente
        const allTasks = await dbService.getAll('tasks');
        const pastUnfinished = allTasks.filter(t => t.date !== today && t.status !== 'completed');

        if (pastUnfinished.length > 0) {
            for (const t of pastUnfinished) {
                // Remove from tasks loop
                await dbService.delete('tasks', t.id);

                // Add to CRM demands
                const newDemand = {
                    id: crypto.randomUUID(),
                    description: `[Auto-Migrado] ${t.title}`,
                    priority: 'medium',
                    nextAction: '',
                    status: 'open',
                    createdAt: Date.now()
                };
                await dbService.add('crm_demands', newDemand);
                allDemands.push(newDemand);
            }
        }

        setTasks(todayTasks);
        setContacts(todayContacts);
        setDispatches(todayDispatches);
        setDemands(allDemands);
    };

    const addTask = async (task) => {
        await dbService.add('tasks', task);
        setTasks(prev => [...prev, task]);
    };

    const updateTask = async (updatedTask) => {
        await dbService.update('tasks', updatedTask);
        setTasks(prev => prev.map(t => t.id === updatedTask.id ? updatedTask : t));
    };

    const addContact = async (contact) => {
        await dbService.add('contacts', contact);
        setContacts(prev => [...prev, contact]);
    };

    const addDispatch = async (dispatch) => {
        await dbService.add('dispatches', dispatch);
        setDispatches(prev => [...prev, dispatch]);
    };

    const addDemand = async (demand) => {
        await dbService.add('crm_demands', demand);
        setDemands(prev => [...prev, demand]);
    };

    const updateDemand = async (updatedDemand) => {
        await dbService.update('crm_demands', updatedDemand);
        setDemands(prev => prev.map(d => d.id === updatedDemand.id ? updatedDemand : d));
    };

    return (
        <RoutineContext.Provider value={{
            tasks, addTask, updateTask,
            contacts, addContact,
            dispatches, addDispatch,
            demands, addDemand, updateDemand,
            today
        }}>
            {children}
        </RoutineContext.Provider>
    );
};

import { useRef } from 'react';
import { LayoutDashboard, Sun, Sunset, Briefcase, Download, Upload, Phone } from 'lucide-react';
import { exportToJSON, importFromJSON } from '../../services/backup';

export function Sidebar({ currentTab, setCurrentTab }) {
    const fileInputRef = useRef(null);
    const menu = [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'morning', label: 'Bloco Manhã', icon: Sun },
        { id: 'afternoon', label: 'Bloco Tarde', icon: Sunset },
        { id: 'history', label: 'Histórico Ligações', icon: Phone },
        { id: 'crm', label: 'CRM Pendências', icon: Briefcase },
    ];

    const handleFileChange = async (e) => {
        const file = e.target.files[0];
        if (file) {
            await importFromJSON(file);
        }
    };

    return (
        <aside className="w-64 h-screen bg-brand-dark text-slate-300 flex flex-col pt-8 border-r border-slate-800 p-4">
            <div className="text-xl font-bold text-white mb-10 px-4 flex items-center gap-2">
                <div className="w-4 h-4 bg-brand-green rounded-full shadow-[0_0_10px_#10B981]"></div>
                Rotina Pro
            </div>

            <nav className="flex-1 flex flex-col gap-2">
                {menu.map((item) => {
                    const Icon = item.icon;
                    const active = currentTab === item.id;
                    return (
                        <button
                            key={item.id}
                            onClick={() => setCurrentTab(item.id)}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${active ? 'bg-slate-800 text-white font-medium shadow-sm' : 'hover:bg-slate-800/50 hover:text-white'
                                }`}
                        >
                            <Icon size={20} className={active ? 'text-brand-green' : 'text-slate-400'} />
                            {item.label}
                        </button>
                    );
                })}
            </nav>

            <div className="mt-auto flex flex-col gap-2">
                <button
                    onClick={() => fileInputRef.current?.click()}
                    className="flex items-center gap-3 px-4 py-3 hover:bg-slate-800/50 hover:text-white rounded-xl transition-all text-sm font-medium"
                >
                    <Upload size={18} className="text-slate-400" />
                    Importar JSON
                </button>
                <input
                    type="file"
                    accept=".json"
                    ref={fileInputRef}
                    style={{ display: 'none' }}
                    onChange={handleFileChange}
                />
                <button
                    onClick={exportToJSON}
                    className="flex items-center justify-center gap-2 w-full py-3 bg-brand-green hover:bg-emerald-600 text-white rounded-xl transition-colors text-sm font-medium"
                >
                    <Download size={16} />
                    Backup Dados
                </button>
            </div>
        </aside>
    );
}

export async function exportToJSON() {
    const { dbService } = await import('./db');

    try {
        const tasks = await dbService.getAll('tasks');
        const contacts = await dbService.getAll('contacts');
        const dispatches = await dbService.getAll('dispatches');
        const demands = await dbService.getAll('crm_demands');

        const dbDump = {
            tasks,
            contacts,
            dispatches,
            crm_demands: demands,
            exportedAt: new Date().toISOString()
        };

        const json = JSON.stringify(dbDump, null, 2);
        const blob = new Blob([json], { type: 'application/json' });
        const url = URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.href = url;
        a.download = `backup_rotina_${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();

        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    } catch (err) {
        console.error("Error exporting DB", err);
        alert("Erro ao exportar banco de dados.");
    }
}

export async function importFromJSON(file) {
    const { dbService } = await import('./db');
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = async (e) => {
            try {
                const data = JSON.parse(e.target.result);

                // Loop keys and add tracking
                for (const store of ['tasks', 'contacts', 'dispatches', 'crm_demands']) {
                    if (data[store] && Array.isArray(data[store])) {
                        for (const item of data[store]) {
                            await dbService.update(store, item); // use update to auto-add or overwrite
                        }
                    }
                }
                alert("Backup importado com sucesso! A página será recarregada.");
                window.location.reload();
                resolve();
            } catch (err) {
                console.error(err);
                alert("Arquivo JSON inválido.");
                reject(err);
            }
        };
        reader.readAsText(file);
    });
}

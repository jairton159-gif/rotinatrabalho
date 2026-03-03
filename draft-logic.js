export const dbService = {
    // ... existing code
    async getUnfinishedTasksPriorTo(date) {
        const db = await openDB();
        return new Promise((resolve, reject) => {
            const request = db.transaction('tasks', 'readonly').objectStore('tasks').getAll();
            request.onsuccess = () => {
                // filter conditions: not completed AND date is strictly before today
                const items = request.result.filter(item => item.status !== 'completed' && item.date < date);
                resolve(items);
            };
            request.onerror = () => reject(request.error);
        });
    },

    async getCallsByDateOrClient(storeName, filterParams) { ... }
}

import { openDB } from 'idb';

const DB_NAME = 'therapy-platform-db';
const DB_VERSION = 2; // Increment version for schema change

export const initDB = async () => {
    return openDB(DB_NAME, DB_VERSION, {
        upgrade(db, oldVersion) {
            // Clients Store
            if (!db.objectStoreNames.contains('clients')) {
                db.createObjectStore('clients', { keyPath: 'id', autoIncrement: true });
            }
            // Tasks Store
            if (!db.objectStoreNames.contains('tasks')) {
                db.createObjectStore('tasks', { keyPath: 'id', autoIncrement: true });
            }
            // Logs Store (ABC Data)
            if (!db.objectStoreNames.contains('logs')) {
                const logStore = db.createObjectStore('logs', { keyPath: 'id', autoIncrement: true });
                logStore.createIndex('clientId', 'clientId');
                logStore.createIndex('date', 'date');
            }
            // AAC Boards Store (v2)
            if (oldVersion < 2 && !db.objectStoreNames.contains('aacBoards')) {
                db.createObjectStore('aacBoards', { keyPath: 'id', autoIncrement: true });
            }
            // AAC Communication Logs (v2)
            if (oldVersion < 2 && !db.objectStoreNames.contains('aacLogs')) {
                const aacLogStore = db.createObjectStore('aacLogs', { keyPath: 'id', autoIncrement: true });
                aacLogStore.createIndex('boardId', 'boardId');
                aacLogStore.createIndex('clientId', 'clientId');
            }
        },
    });
};

export const dbRequest = {
    // Clients
    getClients: async () => {
        const db = await initDB();
        return db.getAll('clients');
    },
    addClient: async (client) => {
        const db = await initDB();
        return db.add('clients', client);
    },

    // Tasks
    getTasks: async () => {
        const db = await initDB();
        return db.getAll('tasks');
    },
    addTask: async (task) => {
        const db = await initDB();
        return db.add('tasks', task);
    },

    // Logs
    getLogs: async () => {
        const db = await initDB();
        return db.getAll('logs');
    },
    addLog: async (log) => {
        const db = await initDB();
        return db.add('logs', { ...log, timestamp: new Date().toISOString() });
    },

    // AAC Boards
    getAACBoards: async () => {
        const db = await initDB();
        return db.getAll('aacBoards');
    },
    addAACBoard: async (board) => {
        const db = await initDB();
        return db.add('aacBoards', { ...board, createdAt: new Date().toISOString() });
    },
    updateAACBoard: async (board) => {
        const db = await initDB();
        return db.put('aacBoards', board);
    },
    deleteAACBoard: async (id) => {
        const db = await initDB();
        return db.delete('aacBoards', id);
    },

    // AAC Communication Logs
    getAACLogs: async () => {
        const db = await initDB();
        return db.getAll('aacLogs');
    },
    addAACLog: async (log) => {
        const db = await initDB();
        return db.add('aacLogs', { ...log, timestamp: new Date().toISOString() });
    },

    // Client Updates
    updateClient: async (client) => {
        const db = await initDB();
        return db.put('clients', client);
    }
};

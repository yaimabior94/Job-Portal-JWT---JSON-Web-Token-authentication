// In-memory DB replacement for LowDB
// Simulates the API: db.read(), db.write(), db.data

class InMemoryDB {
    constructor() {
        this.data = {
            users: [],
            vacancies: [],
            applications: []
        };
    }

    async read() {
        // No-op for in-memory
        return;
    }

    async write() {
        // No-op for in-memory
        return;
    }
}

const db = new InMemoryDB();
export default db;

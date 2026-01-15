import { JSONFilePreset } from 'lowdb/node';

const defaultData = {
    users: [],
    vacancies: [],
    applications: []
};

const db = await JSONFilePreset('db.json', defaultData);

export default db;

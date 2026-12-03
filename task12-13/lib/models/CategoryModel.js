export class CategoryModel {
    constructor(db) {
        this.db = db;
    }

    findAll() {
        return this.db.all('SELECT id, name, type FROM categories ORDER BY id');
    }

    findById(id) {
        return this.db.get('SELECT id, name, type FROM categories WHERE id = ?', [id]);
    }

    async create({ name, type }) {
        const info = await this.db.run('INSERT INTO categories (name, type) VALUES (?, ?)', [name, type]);
        return this.findById(info.lastInsertRowid);
    }
}

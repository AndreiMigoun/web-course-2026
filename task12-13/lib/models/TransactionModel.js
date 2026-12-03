const SELECT_WITH_CATEGORY = `
  SELECT t.id, t.amount, t.category_id, t.date, t.comment,
         c.name AS category_name, c.type AS category_type
  FROM transactions t
  JOIN categories c ON c.id = t.category_id`;

export class TransactionModel {
    constructor(db) {
        this.db = db;
    }

    findAll({ categoryId, type, from, to } = {}) {
        const conditions = [];
        const params = [];

        if (categoryId !== undefined) { conditions.push('t.category_id = ?'); params.push(categoryId); }
        if (type !== undefined) { conditions.push('c.type = ?'); params.push(type); }
        if (from !== undefined) { conditions.push('t.date >= ?'); params.push(from); }
        if (to !== undefined) { conditions.push('t.date <= ?'); params.push(to); }

        const where = conditions.length ? ` WHERE ${conditions.join(' AND ')}` : '';
        return this.db.all(`${SELECT_WITH_CATEGORY}${where} ORDER BY t.date DESC, t.id DESC`, params);
    }

    findById(id) {
        return this.db.get(`${SELECT_WITH_CATEGORY} WHERE t.id = ?`, [id]);
    }

    async create({ amount, category_id, date, comment }) {
        const info = await this.db.run(
            'INSERT INTO transactions (amount, category_id, date, comment) VALUES (?, ?, ?, ?)',
            [amount, category_id, date, comment]
        );
        return this.findById(info.lastInsertRowid);
    }

    async update(id, { amount, category_id, date, comment }) {
        await this.db.run(
            'UPDATE transactions SET amount = ?, category_id = ?, date = ?, comment = ? WHERE id = ?',
            [amount, category_id, date, comment, id]
        );
        return this.findById(id);
    }

    async remove(id) {
        const info = await this.db.run('DELETE FROM transactions WHERE id = ?', [id]);
        return info.changes > 0;
    }
}

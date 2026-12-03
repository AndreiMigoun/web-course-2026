import Database from 'better-sqlite3';
import path from 'node:path';

export class SqliteDatabase {
    #db;

    constructor(filename = path.join(process.cwd(), 'zen-money.db')) {
        this.#db = new Database(filename);
    }

    async exec(sql) {
        this.#db.exec(sql);
    }

    async all(sql, params = []) {
        return this.#db.prepare(sql).all(...params);
    }

    async get(sql, params = []) {
        return this.#db.prepare(sql).get(...params);
    }

    async run(sql, params = []) {
        const info = this.#db.prepare(sql).run(...params);
        return { changes: info.changes, lastInsertRowid: info.lastInsertRowid };
    }

    async batch(statements) {
        const stmtCache = new Map();

        const runAll = this.#db.transaction((items) => {
            const results = [];
            for (const { sql, params = [] } of items) {
                let stmt = stmtCache.get(sql);
                if (!stmt) {
                    stmt = this.#db.prepare(sql);
                    stmtCache.set(sql, stmt);
                }
                const info = stmt.run(...params);
                results.push({
                    changes: info.changes,
                    lastInsertRowid: info.lastInsertRowid,
                });
            }
            return results;
        });

        return runAll(statements);
    }
}
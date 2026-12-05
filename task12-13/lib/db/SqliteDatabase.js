import Database from 'better-sqlite3';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const SOURCE = path.join(process.cwd(), 'zen-money.db');

function resolveFilename() {
    if (!process.env.VERCEL) return SOURCE;

    const target = path.join(os.tmpdir(), 'zen-money.db');
    if (!fs.existsSync(target) && fs.existsSync(SOURCE)) fs.copyFileSync(SOURCE, target);
    return target;
}

export class SqliteDatabase {
    #db;

    constructor(filename = resolveFilename()) {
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
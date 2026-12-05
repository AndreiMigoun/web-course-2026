import { SqliteDatabase } from './db/SqliteDatabase';
import { initSchema } from './db/schema';
import { CategoryModel } from './models/CategoryModel';
import { TransactionModel } from './models/TransactionModel';
import { CategoryController } from './controllers/CategoryController';
import { TransactionController } from './controllers/TransactionController';

async function build() {
    const db = new SqliteDatabase();
    await initSchema(db);

    const categoryModel = new CategoryModel(db);
    const transactionModel = new TransactionModel(db);

    return {
        categoryController: new CategoryController(categoryModel),
        transactionController: new TransactionController(transactionModel, categoryModel)
    };
}

export function getContainer() {
    return (globalThis.__zenContainer ??= build());
}

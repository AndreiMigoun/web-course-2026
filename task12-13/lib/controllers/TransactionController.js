import { NextResponse } from 'next/server';
import { readJson } from '../http';
import { NotFoundError, ValidationError } from '../errors';
import { parseId, validateTransaction, parseTransactionFilters } from '../validators';

export class TransactionController {
    constructor(transactionModel, categoryModel) {
        this.transactionModel = transactionModel;
        this.categoryModel = categoryModel;
    }

    getAll = async (request) => {
        const filters = parseTransactionFilters(request.nextUrl.searchParams);
        return NextResponse.json(await this.transactionModel.findAll(filters));
    };

    getOne = async (request, { params }) => {
        const id = parseId((await params).id);
        const transaction = await this.transactionModel.findById(id);
        if (!transaction) throw new NotFoundError(`Операция с id=${id} не найдена`);
        return NextResponse.json(transaction);
    };

    create = async (request) => {
        const data = await this.#validatedBody(request);
        return NextResponse.json(await this.transactionModel.create(data), { status: 201 });
    };

    update = async (request, { params }) => {
        const id = parseId((await params).id);
        await this.#ensureExists(id);
        const data = await this.#validatedBody(request);
        return NextResponse.json(await this.transactionModel.update(id, data));
    };

    remove = async (request, { params }) => {
        const id = parseId((await params).id);
        if (!(await this.transactionModel.remove(id))) {
            throw new NotFoundError(`Операция с id=${id} не найдена`);
        }
        return NextResponse.json({ deleted: id });
    };

    async #validatedBody(request) {
        const data = validateTransaction(await readJson(request));
        if (!(await this.categoryModel.findById(data.category_id))) {
            throw new ValidationError(`Категория с id=${data.category_id} не существует`);
        }
        return data;
    }

    async #ensureExists(id) {
        if (!(await this.transactionModel.findById(id))) {
            throw new NotFoundError(`Операция с id=${id} не найдена`);
        }
    }
}

import { NextResponse } from 'next/server';
import { readJson } from '../http';
import { validateCategory } from '../validators';

export class CategoryController {
    constructor(categoryModel) {
        this.categoryModel = categoryModel;
    }

    getAll = async () => {
        return NextResponse.json(await this.categoryModel.findAll());
    };

    create = async (request) => {
        const data = validateCategory(await readJson(request));
        return NextResponse.json(await this.categoryModel.create(data), { status: 201 });
    };
}

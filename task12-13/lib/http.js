import { NextResponse } from 'next/server';
import { HttpError, ValidationError } from './errors';

export function handle(fn) {
    return async (request, context) => {
        try {
            return await fn(request, context);
        } catch (err) {
            if (err instanceof HttpError) {
                return NextResponse.json({ error: err.message }, { status: err.status });
            }
            console.error(err);
            return NextResponse.json({ error: 'Внутренняя ошибка сервера' }, { status: 500 });
        }
    };
}

export async function readJson(request) {
    try {
        return await request.json();
    } catch {
        throw new ValidationError('Некорректный JSON в теле запроса');
    }
}

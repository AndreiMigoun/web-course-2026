'use client';

import { useState } from 'react';
import { useApi } from './ApiProvider';

export default function CategoryForm({ defaultType, onCreated, onError }) {
    const api = useApi();
    const [name, setName] = useState('');
    const [type, setType] = useState(defaultType);
    const [error, setError] = useState('');

    async function handleSubmit(event) {
        event.preventDefault();
        if (!name.trim()) {
            setError('Введите название категории');
            return;
        }
        setError('');
        try {
            const created = await api.createCategory({ name: name.trim(), type });
            setName('');
            onCreated(created);
        } catch (err) {
            onError(err.message);
        }
    }

    return (
        <form className="category-form" onSubmit={handleSubmit} noValidate>
            <label className="field">
                <span>Название категории</span>
                <input type="text" maxLength={50} value={name} onChange={(e) => setName(e.target.value)} autoComplete="off" />
                {error && <small className="field__error">{error}</small>}
            </label>
            <label className="field">
                <span>Тип</span>
                <select value={type} onChange={(e) => setType(e.target.value)}>
                    <option value="expense">Расход</option>
                    <option value="income">Доход</option>
                </select>
            </label>
            <button className="btn" type="submit">Создать категорию</button>
        </form>
    );
}

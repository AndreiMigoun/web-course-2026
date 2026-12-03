'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useApi } from './ApiProvider';
import { todayISO } from '@/lib/format';
import Message from './Message';
import CategoryForm from './CategoryForm';

export default function TransactionForm({ transaction = null }) {
    const api = useApi();
    const router = useRouter();
    const editing = transaction !== null;

    const [categories, setCategories] = useState([]);
    const [amount, setAmount] = useState(editing ? String(transaction.amount) : '');
    const [type, setType] = useState(editing ? transaction.category_type : 'expense');
    const [categoryId, setCategoryId] = useState(editing ? String(transaction.category_id) : '');
    const [date, setDate] = useState(editing ? transaction.date : todayISO());
    const [comment, setComment] = useState(editing ? transaction.comment ?? '' : '');
    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState(null);
    const [showCategoryForm, setShowCategoryForm] = useState(false);

    const showError = (text) => setMessage({ text, kind: 'error' });

    useEffect(() => {
        api.getCategories().then(setCategories).catch((err) => showError(err.message));
    }, [api]);

    const visibleCategories = categories.filter((c) => c.type === type);

    function handleTypeChange(event) {
        setType(event.target.value);
        setCategoryId('');
    }

    function validate() {
        const found = {};
        const parsed = amount.trim() === '' ? NaN : Number(amount.trim().replace(',', '.'));

        if (!Number.isFinite(parsed) || parsed <= 0) found.amount = 'Введите сумму больше 0';
        if (!categoryId) found.category = 'Выберите категорию';
        if (!date) found.date = 'Укажите дату';

        setErrors(found);
        if (Object.keys(found).length > 0) return null;

        return { amount: parsed, category_id: Number(categoryId), date, comment: comment.trim() || null };
    }

    async function handleSubmit(event) {
        event.preventDefault();
        const data = validate();
        if (!data) return;

        try {
            if (editing) await api.updateTransaction(transaction.id, data);
            else await api.createTransaction(data);
            router.push('/');
        } catch (err) {
            showError(err.message);
        }
    }

    function handleCategoryCreated(created) {
        setCategories((prev) => [...prev, created]);
        setType(created.type);
        setCategoryId(String(created.id));
        setShowCategoryForm(false);
        setMessage({ text: `Категория «${created.name}» создана`, kind: 'success' });
    }

    return (
        <div className="card">
            <Message message={message} onClose={() => setMessage(null)} />

            <h1 className="card__title">{editing ? 'Редактирование операции' : 'Новая операция'}</h1>

            <form onSubmit={handleSubmit} noValidate>
                <label className="field">
                    <span>Сумма</span>
                    <input
                        className="input--big"
                        type="text"
                        inputMode="decimal"
                        placeholder="0.00"
                        autoComplete="off"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                    />
                    {errors.amount && <small className="field__error">{errors.amount}</small>}
                </label>

                <div className="field-row">
                    <label className="field">
                        <span>Тип</span>
                        <select value={type} onChange={handleTypeChange}>
                            <option value="expense">Расход</option>
                            <option value="income">Доход</option>
                        </select>
                    </label>

                    <label className="field">
                        <span>Категория</span>
                        <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
                            <option value="">Выберите категорию</option>
                            {visibleCategories.map((c) => (
                                <option key={c.id} value={c.id}>{c.name}</option>
                            ))}
                        </select>
                        {errors.category && <small className="field__error">{errors.category}</small>}
                    </label>
                </div>

                <label className="field">
                    <span>Дата</span>
                    <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
                    {errors.date && <small className="field__error">{errors.date}</small>}
                </label>

                <label className="field">
                    <span>Комментарий</span>
                    <input
                        type="text"
                        maxLength={200}
                        placeholder="Необязательно"
                        autoComplete="off"
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                    />
                </label>

                <div className="card__footer">
                    <button className="btn" type="button" onClick={() => router.push('/')}>Отмена</button>
                    <button className="btn btn--primary" type="submit">{editing ? 'Сохранить' : 'Добавить'}</button>
                </div>
            </form>

            <hr className="card__divider" />

            {showCategoryForm ? (
                <CategoryForm defaultType={type} onCreated={handleCategoryCreated} onError={showError} />
            ) : (
                <button className="btn btn--block" type="button" onClick={() => setShowCategoryForm(true)}>
                    Новая категория
                </button>
            )}
        </div>
    );
}

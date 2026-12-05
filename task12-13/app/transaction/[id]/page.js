'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useApi } from '@/components/ApiProvider';
import { formatDate, formatMoney } from '@/lib/format';

const TYPE_LABELS = { income: 'Доход', expense: 'Расход' };

export default function TransactionPage() {
    const api = useApi();
    const { id } = useParams();
    const [transaction, setTransaction] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
        api.getTransaction(id).then(setTransaction).catch((err) => setError(err.message));
    }, [api, id]);

    if (error) {
        return (
            <div className="card">
                <p className="field__error">{error}</p>
                <Link className="btn" href="/">К списку операций</Link>
            </div>
        );
    }
    if (!transaction) return <p className="muted">Загрузка…</p>;

    const sign = transaction.category_type === 'income' ? '+' : '−';

    return (
        <div className="card">
            <h1 className="card__title">Операция №{transaction.id}</h1>

            <dl className="details">
                <div>
                    <dt>Сумма</dt>
                    <dd className={transaction.category_type}>{sign}{formatMoney(transaction.amount)}</dd>
                </div>
                <div>
                    <dt>Тип</dt>
                    <dd>{TYPE_LABELS[transaction.category_type]}</dd>
                </div>
                <div>
                    <dt>Категория</dt>
                    <dd>{transaction.category_name}</dd>
                </div>
                <div>
                    <dt>Дата</dt>
                    <dd>{formatDate(transaction.date)}</dd>
                </div>
                <div>
                    <dt>Комментарий</dt>
                    <dd>{transaction.comment ?? '—'}</dd>
                </div>
            </dl>

            <div className="card__footer">
                <Link className="btn" href="/">К списку</Link>
                <Link className="btn btn--primary" href={`/edit/${transaction.id}`}>Изменить</Link>
            </div>
        </div>
    );
}

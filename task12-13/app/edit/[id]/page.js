'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useApi } from '@/components/ApiProvider';
import TransactionForm from '@/components/TransactionForm';

export default function EditPage() {
    const api = useApi();
    const { id } = useParams();
    const [transaction, setTransaction] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
        api.getTransactions()
            .then((list) => {
                const found = list.find((t) => t.id === Number(id));
                if (found) setTransaction(found);
                else setError('Операция не найдена');
            })
            .catch((err) => setError(err.message));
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

    return <TransactionForm transaction={transaction} />;
}

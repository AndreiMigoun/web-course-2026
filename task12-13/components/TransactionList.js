'use client';

import Link from 'next/link';
import { formatDate, formatMoney } from '@/lib/format';

export default function TransactionList({ transactions, onDelete }) {
    if (transactions.length === 0) {
        return (
            <ul className="transactions">
                <li className="empty">
                    <strong>Операций не найдено</strong>
                    <span>Добавьте первую операцию или измените фильтры</span>
                </li>
            </ul>
        );
    }

    return (
        <ul className="transactions">
            {transactions.map((t) => {
                const sign = t.category_type === 'income' ? '+' : '−';
                const meta = t.comment ? `${formatDate(t.date)} · ${t.comment}` : formatDate(t.date);

                return (
                    <li key={t.id} className={`transaction transaction--${t.category_type}`}>
                        <div className="transaction__avatar">
                            {t.category_name.trim().charAt(0).toUpperCase() || '?'}
                        </div>
                        <div className="transaction__main">
                            <Link className="transaction__category" href={`/transaction/${t.id}`}>{t.category_name}</Link>
                            <span className="transaction__meta">{meta}</span>
                        </div>
                        <div className="transaction__amount">{sign}{formatMoney(t.amount)}</div>
                        <div className="transaction__actions">
                            <Link className="btn btn--small" href={`/edit/${t.id}`}>Изменить</Link>
                            <button className="btn btn--small btn--danger" type="button" onClick={() => onDelete(t)}>
                                Удалить
                            </button>
                        </div>
                    </li>
                );
            })}
        </ul>
    );
}

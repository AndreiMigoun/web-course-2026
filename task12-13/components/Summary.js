import { formatMoney } from '@/lib/format';

export default function Summary({ income, expense }) {
    return (
        <section className="stats" aria-label="Сводка">
            <article className="stat stat--balance">
                <span className="stat__label">Баланс</span>
                <strong className="stat__value">{formatMoney(income - expense)}</strong>
            </article>
            <article className="stat">
                <span className="stat__icon stat__icon--income">↑</span>
                <span className="stat__label">Доходы</span>
                <strong className="stat__value income">{formatMoney(income)}</strong>
            </article>
            <article className="stat">
                <span className="stat__icon stat__icon--expense">↓</span>
                <span className="stat__label">Расходы</span>
                <strong className="stat__value expense">{formatMoney(expense)}</strong>
            </article>
        </section>
    );
}

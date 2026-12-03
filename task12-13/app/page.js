'use client';

import { formatMoney } from '@/lib/format';
import { useTransactions } from '@/hooks/useTransactions';
import Filters from '@/components/Filters';
import Summary from '@/components/Summary';
import TransactionList from '@/components/TransactionList';
import Message from '@/components/Message';

export default function HomePage() {
    const {
        categories, transactions, filters, totals, message,
        closeMessage, changeFilters, resetFilters, removeTransaction
    } = useTransactions();

    function handleDelete(transaction) {
        const text = `Удалить операцию «${transaction.category_name}» на ${formatMoney(transaction.amount)}?`;
        if (window.confirm(text)) removeTransaction(transaction.id);
    }

    return (
        <>
            <Message message={message} onClose={closeMessage} />

            <header className="main__header">
                <h1>Обзор финансов</h1>
                <p>Ваши доходы и расходы в одном месте</p>
            </header>

            <Summary income={totals.income} expense={totals.expense} />

            <section className="history">
                <h2 className="section-title">Операции</h2>
                <Filters filters={filters} categories={categories} onChange={changeFilters} onReset={resetFilters} />
                <TransactionList transactions={transactions} onDelete={handleDelete} />
            </section>
        </>
    );
}

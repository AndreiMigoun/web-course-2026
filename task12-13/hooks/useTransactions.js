'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { useApi } from '@/components/ApiProvider';

const EMPTY_FILTERS = { category_id: '', type: '', from: '', to: '' };
const SETTINGS_KEY = 'zen-money-settings';

export function useTransactions() {
    const api = useApi();

    const [categories, setCategories] = useState([]);
    const [transactions, setTransactions] = useState([]);
    const [filters, setFilters] = useState(EMPTY_FILTERS);
    const [settingsLoaded, setSettingsLoaded] = useState(false);
    const [reloadKey, setReloadKey] = useState(0);
    const [message, setMessage] = useState(null);

    const closeMessage = useCallback(() => setMessage(null), []);
    const showError = useCallback((text) => setMessage({ text, kind: 'error' }), []);

    useEffect(() => {
        const saved = JSON.parse(localStorage.getItem(SETTINGS_KEY));
        if (saved?.filters) setFilters({ ...EMPTY_FILTERS, ...saved.filters });
        setSettingsLoaded(true);
    }, []);

    useEffect(() => {
        api.getCategories().then(setCategories).catch((err) => showError(err.message));
    }, [api, showError]);

    useEffect(() => {
        if (!settingsLoaded) return;
        localStorage.setItem(SETTINGS_KEY, JSON.stringify({ filters }));

        let cancelled = false;
        api.getTransactions(filters)
            .then((data) => { if (!cancelled) setTransactions(data); })
            .catch((err) => { if (!cancelled) showError(err.message); });
        return () => { cancelled = true; };
    }, [api, filters, settingsLoaded, reloadKey, showError]);

    useEffect(() => {
        if (categories.length === 0 || !filters.category_id) return;
        if (!categories.some((c) => String(c.id) === filters.category_id)) {
            setFilters((prev) => ({ ...prev, category_id: '' }));
        }
    }, [categories, filters.category_id]);

    const totals = useMemo(() => {
        let income = 0;
        let expense = 0;
        for (const t of transactions) {
            if (t.category_type === 'income') income += t.amount;
            else expense += t.amount;
        }
        return { income, expense };
    }, [transactions]);

    const changeFilters = useCallback((next) => {
        if (next.from && next.to && next.from > next.to) {
            showError('Дата «с» не может быть позже даты «по»');
            return;
        }
        setFilters(next);
    }, [showError]);

    const resetFilters = useCallback(() => setFilters(EMPTY_FILTERS), []);

    const removeTransaction = useCallback(async (id) => {
        try {
            await api.deleteTransaction(id);
            setMessage({ text: 'Операция удалена', kind: 'success' });
        } catch (err) {
            showError(err.message);
        }
        setReloadKey((k) => k + 1);
    }, [api, showError]);

    return {
        categories, transactions, filters, totals, message,
        closeMessage, changeFilters, resetFilters, removeTransaction
    };
}

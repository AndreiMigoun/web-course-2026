'use client';

const TYPE_LABELS = { income: 'доход', expense: 'расход' };

export default function Filters({ filters, categories, onChange, onReset }) {
    const set = (name) => (event) => onChange({ ...filters, [name]: event.target.value });

    return (
        <form className="filters filters--row" onSubmit={(e) => e.preventDefault()}>
            <label className="field">
                <span>Категория</span>
                <select value={filters.category_id} onChange={set('category_id')}>
                    <option value="">Все категории</option>
                    {categories.map((c) => (
                        <option key={c.id} value={c.id}>{c.name} ({TYPE_LABELS[c.type]})</option>
                    ))}
                </select>
            </label>

            <label className="field">
                <span>Тип</span>
                <select value={filters.type} onChange={set('type')}>
                    <option value="">Все</option>
                    <option value="income">Доходы</option>
                    <option value="expense">Расходы</option>
                </select>
            </label>

            <label className="field">
                <span>С даты</span>
                <input type="date" value={filters.from} onChange={set('from')} />
            </label>

            <label className="field">
                <span>По дату</span>
                <input type="date" value={filters.to} onChange={set('to')} />
            </label>

            <button className="btn filters__reset" type="button" onClick={onReset}>Сбросить</button>
        </form>
    );
}

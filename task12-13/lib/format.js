const money = new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'BYN' });

export const formatMoney = (value) => money.format(value);

export function formatDate(iso) {
    const [y, m, d] = iso.split('-');
    return `${d}.${m}.${y}`;
}

export function todayISO() {
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

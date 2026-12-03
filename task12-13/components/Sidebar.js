'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const LINKS = [
    { href: '/', label: 'Операции' },
    { href: '/add', label: '+ Новая операция' }
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="sidebar">
            <div className="brand">
                <span className="brand__logo">Z</span>
                <span className="brand__name">Zen-Money</span>
            </div>

            <nav className="nav">
                {LINKS.map(({ href, label }) => (
                    <Link
                        key={href}
                        href={href}
                        className={`nav__link${pathname === href ? ' nav__link--active' : ''}`}
                    >
                        {label}
                    </Link>
                ))}
            </nav>
        </aside>
    );
}

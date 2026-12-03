import './globals.css';
import Sidebar from '@/components/Sidebar';
import { ApiProvider } from '@/components/ApiProvider';

export const metadata = {
    title: 'Zen-Money',
    description: 'Ваши доходы и расходы в одном месте'
};

export default function RootLayout({ children }) {
    return (
        <html lang="ru">
            <body>
                <ApiProvider>
                    <div className="app">
                        <Sidebar />
                        <main className="main">{children}</main>
                    </div>
                </ApiProvider>
            </body>
        </html>
    );
}

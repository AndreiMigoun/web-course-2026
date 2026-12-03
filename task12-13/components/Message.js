'use client';

import { useEffect } from 'react';

export default function Message({ message, onClose }) {
    useEffect(() => {
        if (!message) return;
        const timer = setTimeout(onClose, message.kind === 'error' ? 8000 : 3000);
        return () => clearTimeout(timer);
    }, [message, onClose]);

    if (!message) return null;
    return (
        <div className={`message message--${message.kind}`} role="alert">
            {message.text}
        </div>
    );
}

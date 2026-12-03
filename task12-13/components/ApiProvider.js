'use client';

import { createContext, useContext } from 'react';
import { api } from '@/lib/api';

const ApiContext = createContext(api);

export function ApiProvider({ client = api, children }) {
    return <ApiContext.Provider value={client}>{children}</ApiContext.Provider>;
}

export const useApi = () => useContext(ApiContext);

import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

// Удаляет отрендеренные компоненты после каждого теста,
// чтобы тесты не влияли друг на друга.
afterEach(cleanup);

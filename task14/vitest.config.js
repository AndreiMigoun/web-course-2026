import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

const resolvePath = (p) => fileURLToPath(new URL(p, import.meta.url))

export default defineConfig({
  plugins: [react()],
  resolve: {
    // Тестируемые проекты лежат в соседних папках.
    alias: {
      '@todo': resolvePath('../task10-11/src'),
      '@bulls': resolvePath('../task4'),
    },
    // Одна копия React (из task14), даже если зависимости установлены и в task10-11.
    dedupe: ['react', 'react-dom'],
  },
  server: { fs: { strict: false } },
  test: {
    environment: 'jsdom',
    setupFiles: ['./__tests__/setup.js'],
  },
})

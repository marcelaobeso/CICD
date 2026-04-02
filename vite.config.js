import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] })
  ],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/setupTest.js',
    coverage: {
      reporter: ['text', 'json'],
      enabled: true,
      include: ['**/*.jsx'],
      exclude: ['src/main.jsx'],
      all: true,
      thresholds: {
        statements: 70,
        branches: 50,
        functions: 50,
        lines: 50,
      },
    }
  },
})

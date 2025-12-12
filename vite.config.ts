import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'
import dts from 'vite-plugin-dts'

export default defineConfig(({ mode }) => {
  if (mode === 'lib') {
    return {
      plugins: [react(), dts({ include: ['src/components', 'src/index.ts'] })],
      build: {
        lib: {
          entry: resolve(__dirname, 'src/index.ts'),
          name: 'OdamaDesignSystem',
          formats: ['es', 'umd'],
          fileName: (format) => `odama-design-system.${format}.js`,
        },
        rollupOptions: {
          external: ['react', 'react-dom', 'react/jsx-runtime'],
          output: {
            globals: {
              react: 'React',
              'react-dom': 'ReactDOM',
              'react/jsx-runtime': 'jsxRuntime',
            },
          },
        },
      },
    }
  }

  return {
    plugins: [react()],
    root: '.',
    build: {
      outDir: 'dist-demo',
    },
  }
})

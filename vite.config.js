import { defineConfig } from 'vite'
import reactSwc from '@vitejs/plugin-react-swc'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    reactSwc({
      // Configurar para que procese archivos .js como JSX
      include: /\.(jsx?|tsx?)$/,
      jsxImportSource: 'react',
    }),
  ],
  esbuild: {
    // Configurar esbuild para tratar .js como JSX
    include: /\.[jt]sx?$/,
    exclude: [],
    loader: 'jsx',
  },
  optimizeDeps: {
    esbuildOptions: {
      loader: {
        '.js': 'jsx',
        '.ts': 'tsx',
      },
    },
  },
  resolve: {
    alias: {
      '@': '/src',
    },
  },
  server: {
    port: 3000,
    open: true
  }
})
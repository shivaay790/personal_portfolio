import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
// @ts-ignore
import { vitonApiPlugin } from "./vite-plugin-viton-api.js";

// https://vitejs.dev/config/
export default defineConfig(({ mode, isSsrBuild }) => ({
  base: '/',
  server: mode === 'development' ? {
    host: "::",
    port: 8080,
    fs: {
      // Serve this project, plus (optionally) a local VITON checkout so the
      // /viton/* dev routes can reach it. Set VITON_PROJECT_PATH in .env.
      allow: [
        path.resolve(__dirname),
        ...(process.env.VITON_PROJECT_PATH
          ? [path.resolve(process.env.VITON_PROJECT_PATH)]
          : []),
      ]
    },
    proxy: {
      // VITON Frontend Routes
      '/viton/front': {
        target: 'http://localhost:5173',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/viton\/front/, '')
      },
      // VITON Backend API Routes  
      '/viton/back': {
        target: 'http://localhost:8000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/viton\/back/, '')
      }
    }
  } : undefined,
  plugins: [
    react(),
    mode === 'development' ? vitonApiPlugin() : null,
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  ssr: { noExternal: true },
  build: {
    copyPublicDir: !isSsrBuild,
    outDir: isSsrBuild ? 'dist-ssr' : 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: isSsrBuild ? undefined : {
          vendor: ['react', 'react-dom'],
          ui: ['@radix-ui/react-dialog', '@radix-ui/react-dropdown-menu', '@radix-ui/react-tooltip'],
        },
      },
    },
  },
}));

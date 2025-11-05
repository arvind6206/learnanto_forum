import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [
    react({
      // Enable Fast Refresh
      fastRefresh: true,
      // Use the new JSX runtime
      jsxRuntime: 'automatic',
      // Add any other React plugin options here
    }),
    tailwindcss(),
  ],
  // Add .jsx to the list of extensions to resolve
  resolve: {
    extensions: ['.mjs', '.js', '.ts', '.jsx', '.tsx', '.json'],
  },
  // Development server configuration
  server: {
    // Using default Vite port (5173)
    open: true,
  },
  // Configure the build output
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: true,
  },
  // Environment variables
  define: {
    'process.env': {}
  }
});

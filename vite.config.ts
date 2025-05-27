import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer';
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons';
import type { UserConfig } from 'vite';

// https://vitejs.dev/config/
export default defineConfig(({ mode }: { mode: string }): UserConfig => {
  const isDocker = process.env.DOCKER_BUILD === 'true';

  return {
    server: {
      host: "::",
      port: 8080,
    },
    plugins: [
      // React plugin is essential for React support in Vite
      react({
        // Use SWC for faster compilation
        useAtYourOwnRisk_mutateSwcOptions: (options) => {
          options.jsc = options.jsc || {};
          options.jsc.transform = options.jsc.transform || {};
          options.jsc.transform.react = {
            runtime: 'automatic',
            development: mode === 'development',
            refresh: true
          };
        },
        // Set development target
        devTarget: "es2020"
      }),
      ViteImageOptimizer({
        png: {
          quality: 80,
        },
        jpeg: {
          quality: 80,
        },
        jpg: {
          quality: 80,
        },
        webp: {
          lossless: true,
        },
        svg: {
          multipass: true,
          plugins: [
            {
              name: 'preset-default',
              params: {
                overrides: {
                  removeViewBox: false,
                  cleanupNumericValues: {
                    floatPrecision: 2,
                  },
                },
              },
            },
            'removeDimensions',
            'sortAttrs',
          ],
        },
        logStats: true,
      }),
      createSvgIconsPlugin({
        // Specify the icon folder to be cached
        iconDirs: [path.resolve(process.cwd(), 'public')],
        // Specify symbolId format
        symbolId: 'icon-[name]',
        // Optimize SVGs
        svgoOptions: {
          plugins: [
            {
              name: 'preset-default',
              params: {
                overrides: {
                  removeViewBox: false
                }
              }
            },
            'removeDimensions'
          ]
        }
      }),
      mode === 'development' &&
      componentTagger(),
    ].filter(Boolean),
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
      extensions: ['.mjs', '.js', '.ts', '.jsx', '.tsx', '.json'] // Ensure React file extensions are supported
    },
    build: {
      target: 'es2015',
      cssMinify: 'lightningcss',
      cssCodeSplit: true,
      reportCompressedSize: true,
      outDir: 'dist',
      emptyOutDir: true,
      sourcemap: mode === 'development',
      minify: 'esbuild',
      rollupOptions: {
        output: {
          manualChunks: {
            'vendor-react': ['react', 'react-dom'],
            'vendor-ui': ['@radix-ui/react-accordion', '@radix-ui/react-alert-dialog', '@radix-ui/react-aspect-ratio', 
                          '@radix-ui/react-avatar', '@radix-ui/react-checkbox', '@radix-ui/react-collapsible',
                          '@radix-ui/react-context-menu', '@radix-ui/react-dialog', '@radix-ui/react-dropdown-menu',
                          '@radix-ui/react-hover-card', '@radix-ui/react-label', '@radix-ui/react-menubar',
                          '@radix-ui/react-navigation-menu', '@radix-ui/react-popover', '@radix-ui/react-progress',
                          '@radix-ui/react-radio-group', '@radix-ui/react-scroll-area', '@radix-ui/react-select',
                          '@radix-ui/react-separator', '@radix-ui/react-slider', '@radix-ui/react-slot',
                          '@radix-ui/react-switch', '@radix-ui/react-tabs', '@radix-ui/react-toast',
                          '@radix-ui/react-toggle', '@radix-ui/react-toggle-group', '@radix-ui/react-tooltip'],
          },
          chunkFileNames: 'assets/js/[name]-[hash].js',
          entryFileNames: 'assets/js/[name]-[hash].js',
          assetFileNames: ({name}) => {
            if (/\.(gif|jpe?g|png|svg|webp)$/.test(name ?? '')) {
              return 'assets/images/[name]-[hash][extname]';
            }
            if (/\.css$/.test(name ?? '')) {
              return 'assets/css/[name]-[hash][extname]';
            }
            return 'assets/[name]-[hash][extname]';
          },
        },
      },
      assetsInlineLimit: 4096, // 4kb
      // Optimize for LCP
      modulePreload: {
        polyfill: true,
      },
      chunkSizeWarningLimit: 800,
    },
    // Ensure public directory files are correctly served
    publicDir: 'public',
    // Ensure consistent handling of external dependencies
    optimizeDeps: {
      include: ['react', 'react-dom'],
    },
  };
});

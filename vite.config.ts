import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer';
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons';
import viteImagemin from 'vite-plugin-imagemin';
import { Plugin } from 'vite';

// Create a plugin to replace placeholder hashes with actual hashes
const replaceHashPlaceholders: Plugin = {
  name: 'replace-hash-placeholders',
  enforce: 'post',
  apply: 'build',
  transformIndexHtml: {
    order: 'post',
    handler(html, ctx) {
      // Extract actual chunk names from manifest
      const chunks = Object.keys(ctx.bundle || {});
      
      // Replace each placeholder with the actual filename
      ['react', 'react-primitives', 'radix-ui', 'ui-libs', 'lcp', 'index'].forEach(chunkName => {
        const actualChunk = chunks.find(chunk => 
          chunk.includes(`${chunkName}-`) && chunk.endsWith('.js')
        );
        
        if (actualChunk) {
          const actualPath = `/assets/js/${path.basename(actualChunk)}`;
          const placeholderRegex = new RegExp(`\\/assets\\/js\\/${chunkName}-\\[hash\\]\\.js`, 'g');
          html = html.replace(placeholderRegex, actualPath);
        }
      });
      
      return html;
    }
  }
};

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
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
    viteImagemin({
      gifsicle: {
        optimizationLevel: 7,
        interlaced: false,
      },
      optipng: {
        optimizationLevel: 7,
      },
      mozjpeg: {
        quality: 80,
      },
      pngquant: {
        quality: [0.8, 0.9],
        speed: 4,
      },
      svgo: {
        plugins: [
          {
            name: 'removeViewBox',
            active: false,
          },
          {
            name: 'removeEmptyAttrs',
            active: false,
          },
        ],
      },
      webp: {
        quality: 80,
        method: 6,
      },
      verbose: true,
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
    replaceHashPlaceholders,
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    target: 'es2015',
    cssMinify: 'lightningcss',
    cssCodeSplit: true,
    reportCompressedSize: true,
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          // Create specific chunk for Hero component as it contains LCP
          if (id.includes('src/components/Hero.tsx')) {
            return 'lcp';
          }
          
          // Create a vendor chunk with proper dependency order
          if (id.includes('node_modules')) {
            // React and React dependencies must load first and in a single chunk
            // This ensures createContext and other React APIs are available
            if (id.includes('react') || 
                id.includes('scheduler') || 
                id.includes('object-assign') ||
                id.includes('use-sync-external-store')) {
              return 'react';
            }
            
            // Split UI libraries to avoid initialization order problems
            if (id.includes('@radix-ui')) {
              // Process radix-ui separately
              if (id.includes('@radix-ui/react-slot') || 
                  id.includes('@radix-ui/react-use-callback-ref') ||
                  id.includes('@radix-ui/react-compose-refs')) {
                // Basic primitives go with React
                return 'react-primitives';
              }
              return 'radix-ui';
            }
            
            // Other UI dependencies
            if (id.includes('sonner') || 
                id.includes('lucide') || 
                id.includes('vaul') || 
                id.includes('cmdk')) {
              return 'ui-libs';
            }
            
            // Other vendor dependencies
            return 'vendor';
          }
          
          // Create a chunk for non-LCP components that can be loaded later
          if (id.includes('src/components') && 
              !id.includes('Hero') && 
              !id.includes('Navbar')) {
            return 'components';
          }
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
    sourcemap: mode !== 'production',
    minify: 'esbuild',
    esbuildOptions: {
      drop: mode === 'production' ? ['console', 'debugger'] : [],
      legalComments: 'none',
      treeShaking: true,
    },
    // Optimize for LCP
    modulePreload: {
      polyfill: true,
    },
    // Lower the first byte time by improving compression
    chunkSizeWarningLimit: 800, // Lower from default to encourage smaller chunks
  },
}));

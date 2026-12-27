import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * 1) 개발 서버(`npm run dev`) 접속 시 `/` 요청을 소스 엔트리(`app.html`)로 연결합니다.
 * 2) 프로덕션 빌드(`npm run build`) 시 `file://` 직접 실행과 GitHub Pages 루트 배포 모두에서
 *    CORS 오류 없이 바로 열리는 루트 `index.html`을 자동 생성합니다.
 */
function standaloneIndexPlugin(): Plugin {
  return {
    name: 'standalone-index-plugin',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (req.url === '/' || req.url === '/index.html') {
          req.url = '/app.html';
        }
        next();
      });
    },
    closeBundle() {
      const devHtml = fs.readFileSync(path.resolve(__dirname, 'app.html'), 'utf-8');
      const rootHtml = devHtml
        .replace('</head>', '    <link rel="stylesheet" href="./dist/game.css" />\n  </head>')
        .replace(
          '<script type="module" src="/src/main.tsx"></script>',
          '<script defer src="./dist/game.js"></script>'
        );
      fs.writeFileSync(path.resolve(__dirname, 'index.html'), rootHtml, 'utf-8');
    },
  };
}

export default defineConfig(({ command }) => ({
  base: './',
  publicDir: false,
  plugins: [react(), standaloneIndexPlugin()],
  server: {
    port: 5173,
  },
  ...(command === 'build'
    ? {
        define: {
          'process.env.NODE_ENV': JSON.stringify('production'),
        },
      }
    : {}),
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    cssCodeSplit: false,
    // Mona10x12 폰트(각 ~165KB)를 CSS에 data URI로 인라인하여 file:// 환경에서도 폰트 CORS 차단 방지
    assetsInlineLimit: 300000,
    rollupOptions: {
      input: path.resolve(__dirname, 'src/main.tsx'),
      output: {
        format: 'iife',
        name: 'SciencePuzzleVillage',
        inlineDynamicImports: true,
        entryFileNames: 'game.js',
        assetFileNames: (assetInfo) => {
          if (assetInfo.name?.endsWith('.css')) return 'game.css';
          return 'assets/[name][extname]';
        },
      },
    },
  },
}));

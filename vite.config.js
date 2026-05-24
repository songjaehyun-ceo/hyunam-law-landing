import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // base: './' 로 설정하면 빌드 결과물의 자산 경로가 상대 경로가 되어
  // FTP로 어떤 경로(루트든 서브폴더든)에 업로드해도 동작합니다.
  base: './',
  build: {
    outDir: '배포파일',
    emptyOutDir: true,
  },
  server: {
    host: true,
    port: 5173,
  },
});

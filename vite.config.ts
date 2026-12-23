import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  // './' 로 두면 나중에 어떤 주소(하위 폴더 포함)에 올려도 파일을 찾을 수 있습니다.
  base: './',
  plugins: [react(), tailwindcss()],
});

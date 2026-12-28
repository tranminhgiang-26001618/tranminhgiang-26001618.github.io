import { defineConfig } from 'astro/config';

// GitHub Actions điền SITE và BASE_PATH khi đăng trang; chạy trên máy thì không cần.
export default defineConfig({
  site: process.env.SITE || undefined,
  base: process.env.BASE_PATH || '/',
  // Rê chuột vào link là tải trước trang đó, bấm vào mở gần như ngay
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  devToolbar: { enabled: false },
  vite: {
    // Trình nén CSS gộp sai animation-timeline, làm hỏng hiệu ứng cuộn.
    build: { cssMinify: false },
    // Chuẩn bị sẵn Three.js để trang xem thử không tải hụt
    optimizeDeps: { include: ['three', 'lenis', ...['EffectComposer', 'RenderPass', 'UnrealBloomPass', 'OutputPass'].map((t) => `three/addons/postprocessing/${t}.js`)] },
  },
});

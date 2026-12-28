import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Biểu mẫu có thể lưu ô trống thành null, nên mọi ô người dùng điền đều được phép trống
const chu = z.string().nullish().transform((v) => v?.trim() ?? '');

const baiTap = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/bai-tap' }),
  schema: z.object({
    thuTu: z.number(),
    tieuDe: z.string(),
    muc: z.string(),
    chuong: z.string(), // tên bài học trong đề
    tomTat: chu,
    mau: z.string(), // màu sáng của hạt
    mau2: z.string(), // màu đậm của hạt
    hoanThanh: z.boolean().nullish().transform(Boolean),
    // Tóm tắt đầu bài, để người chấm nắm ý trong vài giây
    mucTieu: chu,
    quaTrinh: chu,
    sanPham: chu,
    // Sản phẩm cuối cùng: tệp tải lên (PDF, ảnh) hoặc link (video, Google Drive)
    tepDinhKem: z.array(z.object({ ten: chu, tep: chu, link: chu })).nullish()
      .transform((ds) => (ds ?? []).filter((t) => t.tep || t.link)),
  }),
});

export const collections = { baiTap };

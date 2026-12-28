import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const baiTap = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/bai-tap' }),
  schema: z.object({
    thuTu: z.number(),
    tieuDe: z.string(),
    muc: z.string(),
    chuong: z.string(), // tên bài học trong đề
    tomTat: z.string(),
    mau: z.string(), // màu sáng của hạt
    mau2: z.string(), // màu đậm của hạt
    hoanThanh: z.boolean().default(false),
    // Tóm tắt đầu bài, để người chấm nắm ý trong vài giây
    mucTieu: z.string().optional(),
    quaTrinh: z.string().optional(),
    sanPham: z.string().optional(),
    // Sản phẩm cuối cùng: file PDF, hình ảnh, link video
    tepDinhKem: z.array(z.object({ ten: z.string(), link: z.string() })).default([]),
  }),
});

export const collections = { baiTap };

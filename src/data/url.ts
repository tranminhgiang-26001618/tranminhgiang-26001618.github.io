// Thêm đường dẫn gốc của GitHub Pages (ví dụ /portfolio) vào link nội bộ.
const goc = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (duongDan: string) => goc + duongDan;

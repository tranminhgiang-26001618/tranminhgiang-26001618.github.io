// Nội dung nằm ở ca-nhan.json, sửa qua trang quản trị (Pages CMS) hoặc sửa thẳng file đó.
// Mục nào để trống sẽ hiện "Chờ bổ sung". Trang này công khai: không ghi mã sinh viên, số điện thoại, địa chỉ.
import duLieu from './ca-nhan.json';

// Biểu mẫu có thể lưu ô trống thành null hoặc bỏ hẳn ô đó
const goc = duLieu as Record<string, unknown>;
const chu = (k: string) => (typeof goc[k] === 'string' ? (goc[k] as string).trim() : '');
const ds = (k: string) => (Array.isArray(goc[k]) ? (goc[k] as unknown[]).map((m) => String(m ?? '').trim()).filter(Boolean) : []);

export const caNhan = {
  hoTen: chu('hoTen'),
  nganh: chu('nganh'),
  truong: chu('truong'),
  gioiThieu: chu('gioiThieu'),
  soThich: ds('soThich'),
  mucTieuHocTap: ds('mucTieuHocTap'),
  dinhHuong: chu('dinhHuong'),
};

export const mucTieuPortfolio = chu('mucTieuPortfolio');
export const monHoc = 'Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo';

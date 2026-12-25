/** Mọi link nội bộ đi qua đây để có `base` của GitHub Pages. Đường dẫn trang kết thúc bằng "/". */
export const url = (path = '') =>
  import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + path.replace(/^\//, '');

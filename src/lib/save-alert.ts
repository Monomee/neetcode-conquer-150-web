import { save, type Progress } from './progress';

const alert = document.createElement('p');
alert.className = 'save-error';
alert.setAttribute('role', 'alert');
document.body.append(alert);

/** Lưu, không lưu được thì báo ở cuối màn hình. */
export function saveOrWarn(progress: Progress): boolean {
  const saved = save(progress);
  alert.textContent = saved
    ? ''
    : 'Chưa lưu được: trình duyệt đang chặn trang lưu dữ liệu. Hãy tắt chế độ ẩn danh hoặc cho phép trang lưu dữ liệu.';
  return saved;
}

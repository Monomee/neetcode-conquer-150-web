# CLAUDE.md

Trang web tĩnh dạy kiến thức cấu trúc dữ liệu và thuật toán bằng tiếng Việt, đi theo NeetCode 150. Người học đọc ở đây rồi tự làm bài trên neetcode.io bằng C#.

## Đọc trước khi làm

- `docs/PLAN.md`: kiến trúc, cấu trúc trang, thiết kế, các giai đoạn.
- `docs/LESSONS.md`: nội dung bắt buộc của từng bài học.
- `data/roadmap.json`: nguồn dữ liệu duy nhất cho thứ tự, bài học, bài tập và link. Không chép dữ liệu này sang chỗ khác.

## Luật không được phá

1. **Không giải bài trong danh sách 150.** Không code, không mã giả từng bước, không nêu "bài X dùng kỹ thuật Y" ngoài những gì `roadmap.json` đã có. Mỗi bài học chỉ viết code đầy đủ cho phần **Ví dụ** trong `LESSONS.md`.
2. Bài học có mục **Không được lộ** thì dạy cơ chế bằng hình minh họa và lời, không viết code C# cho các bài được nêu.
3. Viết bằng tiếng Việt tự nhiên, câu ngắn. Giữ thuật ngữ tiếng Anh quen dùng (stack, heap, hash, node). Giải thích thuật ngữ ở lần xuất hiện đầu tiên.
4. Code mẫu là C#, để trong `samples/`, trang web nạp từ đó. Không dán code trực tiếp vào MDX.
5. Hình minh họa chạy từ thuật toán thật bằng TypeScript, không dựng sẵn khung hình bằng tay.
6. Mọi link nội bộ đi qua hàm `url()` để có `base` của GitHub Pages.
7. Không ghi credit Claudecode vào bất cứ commit hay contributor nào.  

## Cách làm việc

- Làm đúng giai đoạn được giao trong `PLAN.md`, xong thì dừng và báo. Không tự làm sang giai đoạn sau.
- Mỗi bài học một commit. Trước khi commit chạy `npm run check`.
- Máy là Windows, ổ C gần đầy: project, cache npm và file tạm để ở ổ D.
- Chỗ nào không chắc về kiến thức thì kiểm chứng bằng cách chạy thử, đừng đoán.

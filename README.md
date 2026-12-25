# Học thuật toán theo NeetCode 150 (C#)

Trang web tiếng Việt dạy cấu trúc dữ liệu và thuật toán: đọc bài có hình minh họa chạy từng bước, rồi tự làm bài trên neetcode.io bằng C#. Lộ trình có 22 bước, 60 bài học và 150 bài tập.

**Mở trang web:** https://monomee.github.io/neetcode-conquer-150-web/

Trang này không có lời giải cho 150 bài.

## Chạy trên máy

Cần Node.js 22.23.4 trở lên.

```
npm install
npm run dev
npm run check
```

`npm run check` kiểm tra kiểu, chạy test, build thử, rồi rà dữ liệu và link. Nên chạy trước mỗi commit.

Code C# mẫu nằm trong `samples/`, test bằng `dotnet test samples` (cần .NET SDK 11). GitHub Actions cũng chạy các test này nên máy không bắt buộc phải cài.

## Tài liệu

- [Kế hoạch dựng web](docs/PLAN.md)
- [Đặc tả các bài học](docs/LESSONS.md)
- [Lộ trình dạng chữ](docs/ROADMAP.md) (có nói lý do xếp bài Hard, đọc trước có thể lộ hướng giải)

# Kế hoạch dựng web học NeetCode 150

## 1. Mục tiêu

Một trang web tĩnh trên GitHub Pages. Người học mở lộ trình, đọc bài kiến thức có hình minh họa chạy từng bước, rồi bấm link sang neetcode.io làm bài bằng C#.

**Có:** lộ trình 22 bước, 60 bài học, hình minh họa tương tác, code C# cho ví dụ, câu hỏi tự kiểm tra, đánh dấu tiến độ, nhắc ôn.

**Không có:** lời giải hay gợi ý cho 150 bài, tài khoản, máy chủ, trình chạy code, bình luận.

## 2. Công nghệ

- **Astro** bản ổn định mới nhất, nội dung bằng **MDX**, TypeScript bật `strict`. Giữ TypeScript bản 6 cho tới khi `@astrojs/check` hỗ trợ bản 7.
- Phần tương tác viết bằng TypeScript thuần dưới dạng custom element, vẽ bằng SVG. Không dùng React hay thư viện vẽ đồ thị.
- Tô màu code bằng Shiki (có sẵn trong Astro).
- Font tự lưu trong project qua `@fontsource`: Be Vietnam Pro cho chữ, JetBrains Mono cho code.
- Test logic minh họa bằng Vitest.
- Deploy bằng GitHub Actions.

Dữ liệu người học lưu trong `localStorage`, có nút xuất/nhập file JSON để chuyển máy. Mọi lần đọc ghi đều bọc `try/catch`.

## 3. Cấu trúc thư mục

```
CLAUDE.md  README.md
docs/                        PLAN.md  LESSONS.md  ROADMAP.md
data/roadmap.json            nguồn dữ liệu duy nhất
samples/                     project C#: code ví dụ và test
  Lessons/<lesson-id>.cs
  Tests/
src/
  content/lessons/<lesson-id>.mdx
  components/                Code, Quiz, Callout, Viz, ProblemList…
  viz/
    core/player.ts           bộ điều khiển chạy từng bước
    core/views/              array, hash, chart, buckets, stack, bars, grid, line, graph (danh sách, cây, đồ thị), table, bits...
    <lesson-id>.ts           thuật toán → danh sách khung hình
  lib/roadmap.ts progress.ts url.ts
  pages/index.astro  lo-trinh.astro  bai/index.astro  bai/[id].astro  on-tap.astro
.github/workflows/deploy.yml
```

## 4. Các trang

**Trang chủ:** một nút lớn "Học tiếp" dẫn đúng chỗ đang dở, tiến độ từng chặng, số bài cần ôn hôm nay.

**Lộ trình:** 4 chặng, 22 bước theo `roadmap.json`. Mỗi bước hiện theo cụm: học gì, rồi làm gì. Bài tập có link NeetCode, link LeetCode, độ khó và ba trạng thái: *chưa làm*, *tự giải được*, *cần xem gợi ý*. Mục **Quay lại (Hard)** tách riêng, phần `why` ẩn sau nút "Vì sao làm lúc này?" để không lộ hướng giải. Bước `light` có nhãn "ngày nhẹ". Bài học chưa viết hiện "sắp có", không để link chết. Trường `overlap` của bài học chỉ dùng cho người viết nội dung, không bao giờ hiện ra web.

**Bài học:** `bai/` liệt kê 60 bài theo bước, có ô tìm theo tên và mô tả, gõ không dấu cũng ra. Từng bài thì xem mục 5.

**Ôn tập:** các bài đến hạn. *Cần xem gợi ý* thì ôn sau 3, 7, 21 ngày; *tự giải được* thì ôn sau 30 ngày. Ôn mà vẫn phải xem gợi ý thì quay về mốc 3 ngày. Qua đủ ba mốc 3, 7, 21 thì tính như bài tự giải được. Trang này không ghi bài thuộc bước nào, vì tên bước là tên kỹ thuật.

## 5. Khuôn một bài học

Theo đúng thứ tự, đọc hết trong khoảng 10–15 phút:

1. **Vấn đề:** 2–4 câu, một tình huống cho thấy cách làm ngây thơ chậm hoặc rối ở đâu.
2. **Hình dung:** minh họa tương tác, đặt ngay đầu bài. Có sẵn dữ liệu mẫu và một ca đặc biệt để thử.
3. **Cơ chế:** giải thích vì sao đúng và vì sao nhanh, đi từ hình vừa xem.
4. **Code C#:** ví dụ trong `LESSONS.md`. Khi chạy minh họa của đúng ví dụ đó thì dòng code tương ứng sáng lên.
5. **Độ phức tạp:** thời gian, bộ nhớ, và một câu giải thích từng cái.
6. **Dấu hiệu nhận biết:** 3–5 dấu hiệu trong đề cho thấy nên nghĩ tới kỹ thuật này, và một trường hợp trông giống mà không dùng được.
7. **Lỗi hay gặp:** 2–4 lỗi, mỗi lỗi có đoạn code sai và cách sửa.
8. **Trong Unity:** chỉ khi `LESSONS.md` có mục này, 1–3 câu.
9. **Tự kiểm tra:** 3 câu hỏi, trả lời xong mới hiện giải thích. Hỏi cách hiểu, không hỏi thuộc lòng.
10. **Làm bài:** danh sách bài của cụm lấy từ `roadmap.json`, không kèm nhận xét về cách giải. Cụm không có bài tập (`big-o`, `csharp-collections`, `dynamic-arrays`, `bst-sets-maps`) thì dẫn sang bài học kế tiếp.

## 6. Bộ minh họa

Mỗi bài có một hàm thuần nhận input, trả về danh sách khung hình:

```ts
type Frame = {
  view: ViewState;      // trạng thái để vẽ
  note: string;         // một câu tiếng Việt: vừa làm gì, vì sao
  line?: string;        // nhãn "//# ten" cuối dòng trong code C# của ví dụ
  vars?: Record<string, string | number>;
};
```

Bài thao tác trực tiếp (kéo thanh, bấm công tắc, vẽ đồ thị, như `big-o`, `bit-operations`, `intro-to-graphs`) không ép vào danh sách khung hình: hàm thuần nhận trạng thái người học chọn, trả về `ViewState` để vẽ, dùng chung các view.

Bộ điều khiển dùng chung cho bài chạy từng bước: chạy/dừng, lùi, tới, kéo thanh bước, đổi tốc độ, nhập dữ liệu khác, về ban đầu. Phím mũi tên và phím cách dùng được khi khung minh họa đang được chọn.

- Input sai thì báo rõ ngay cạnh ô nhập và giữ hình cũ.
- Giới hạn kích thước input để hình luôn đọc được.
- Tôn trọng `prefers-reduced-motion`. Câu `note` nằm trong vùng `aria-live`.
- Dùng được trên màn hình rộng 360 px.
- Mỗi hàm có test: khung cuối phải khớp kết quả của một cách làm đơn giản trên input ngẫu nhiên, và ca rỗng không lỗi.

### Thêm một bài học

1. `samples/Lessons/<id>.cs`: mỗi đoạn code hiện trên web nằm trong một `#region ten`, kể cả code sai ở mục Lỗi hay gặp. Dòng cần sáng lên khi chạy hình thì thêm `//# nhan` ở cuối, web tự bỏ phần này. Dòng trong cặp Sai/Sửa nên dài tối đa khoảng 52 ký tự, chú thích dài thì để ở dòng trên.
2. `samples/Tests/<id>.cs`: so với cách làm đơn giản trên input ngẫu nhiên, và chứng minh code sai thật sự sai.
3. `src/viz/<id>.ts`: `kind` là `steps` (nhập dữ liệu rồi chạy), `actions` (bấm thao tác) hoặc `direct` (kéo đoạn, kéo một thanh, hay bấm nút chọn, hình đổi ngay). Thêm `<id>.test.ts` so khung cuối với cách làm đơn giản. `viz.test.ts` tự kiểm tra các luật chung: vừa khung 360 px, có lời ở mọi bước, nhãn dòng code có thật.
4. `src/content/lessons/<id>.mdx`: dùng `<Viz name code />`, `<Sample file region label />`, `<Quiz question options answer>`, và `<div class="pair">` cho hai thứ đứng cạnh nhau (cặp Sai/Sửa, lời và code, hai đoạn văn). Trong mục Hình dung, hình đặt cuối cùng. Mục "Làm bài" do khuôn trang tự thêm.

## 7. Thiết kế

- Cảm giác một cuốn sổ tay kỹ thuật dễ đọc: nền phẳng, nhiều khoảng trắng, hình là nhân vật chính. Có sáng và tối.
- Chữ 17–18 px, giãn dòng 1,7 cho dấu tiếng Việt. Đoạn văn dài giữ khoảng 70–80 ký tự mỗi dòng.
- Màn hình rộng thì dàn hai cột cho hết bề ngang, không để chữ dồn một bên: Vấn đề, Hình dung, Cơ chế ở bên trái và hình đứng yên bên phải; Độ phức tạp cạnh Dấu hiệu nhận biết; ba câu hỏi xếp ngang. Màn hẹp thì một cột theo đúng thứ tự mục 5.
- Màu trong minh họa mang cùng một nghĩa ở **mọi** bài và luôn kèm ký hiệu, không chỉ dựa vào màu:

| Nghĩa | Màu | Ký hiệu |
|---|---|---|
| Đang xét | hổ phách | viền dày |
| Đang giữ (cửa sổ, stack, đường đi) | xanh dương | nền nhạt |
| Đã chốt / đáp án | xanh lá | dấu tích |
| Đã loại | xám | mờ, gạch chéo |
| Sai / vi phạm | đỏ | viền đứt |

- Tránh nền gradient, thẻ lồng thẻ, emoji thay cho biểu tượng.

## 8. Kiểm tra tự động

`npm run check` gồm: kiểm tra kiểu, test minh họa, build, và một script kiểm tra:

- `roadmap.json` có đúng 150 bài và 60 bài học, không trùng.
- Mỗi file MDX có id khớp `roadmap.json` và đủ các mục bắt buộc ở phần 5.
- Không có link nội bộ hỏng hoặc thiếu `base`.
- Mỗi bài học đã viết có code trong `samples/`.

Code C# được build và test trên GitHub Actions bằng `actions/setup-dotnet`, nên máy cá nhân không bắt buộc cài .NET SDK.

## 9. GitHub Pages

- Repo để **public** nếu dùng tài khoản GitHub miễn phí. Vào Settings → Pages, mục Source chọn **GitHub Actions**.
- `astro.config.mjs`: `site: 'https://<username>.github.io'`, `base: '/<tên-repo>'`.
- Commit cả `package-lock.json`, vì action dựa vào nó để nhận ra trình quản lý gói.

```yaml
name: Deploy
on:
  push: { branches: [main] }
  workflow_dispatch:
permissions: { contents: read, pages: write, id-token: write }
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: withastro/action@v6
  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment: { name: github-pages, url: '${{ steps.deployment.outputs.page_url }}' }
    steps:
      - id: deployment
        uses: actions/deploy-pages@v5
```

Thêm job chạy `npm run check` và test C# trước job `build`. Khi dựng, đối chiếu lại phiên bản action với hướng dẫn hiện hành của Astro.

## 10. Các giai đoạn

Mỗi giai đoạn là một hoặc vài phiên Claude Code. Dán câu lệnh bên dưới, xem kết quả trên web thật, rồi mới sang giai đoạn sau.

### Giai đoạn 0: Khung và deploy

> Đọc CLAUDE.md và PLAN.md. Làm giai đoạn 0: khởi tạo Astro theo mục 2 và 3, viết workflow ở mục 9, tạo trang chủ tạm, tạo repo GitHub và deploy. Hỏi tôi tên repo trước khi tạo. Dừng khi tôi mở được trang thật.

**Xong khi:** link GitHub Pages mở được, tải lại trang con không lỗi 404, font tiếng Việt hiện đúng dấu.

### Giai đoạn 1: Lộ trình và tiến độ

> Làm giai đoạn 1: trang chủ, trang lộ trình và phần lưu tiến độ theo mục 4, lấy toàn bộ dữ liệu từ data/roadmap.json. Chưa viết bài học nào. Viết cả script kiểm tra ở mục 8.

**Xong khi:** đủ 22 bước, 150 bài, link NeetCode mở đúng bài, đánh dấu xong tải lại vẫn còn, xuất rồi nhập lại được. Từ lúc này đã dùng được lộ trình để làm bài.

### Giai đoạn 2: Bộ minh họa và 3 bài mẫu

> Làm giai đoạn 2: bộ minh họa ở mục 6 và khuôn bài học ở mục 5, áp dụng cho 3 bài dynamic-arrays, hash-usage, prefix-sums trong LESSONS.md. Làm thật kỹ vì 57 bài sau sẽ theo 3 bài này. Xong thì chụp màn hình ở 360 px và 1280 px, tự xem lại rồi sửa trước khi báo.

**Xong khi:** bạn học thử cả 3 bài và thấy hiểu. **Dừng ở đây để góp ý.** Sửa khuôn lúc này rẻ, sửa sau khi có 60 bài thì rất tốn.

### Giai đoạn 3: Nội dung chặng 1 (các bài còn lại của bước 1 đến 7)

> Làm giai đoạn 3. Viết các bài học còn lại của bước 1 theo LESSONS.md, đúng khuôn của 3 bài mẫu, mỗi bài một commit. Xong bước 1 thì dừng để tôi xem.

Lặp lại câu này cho từng bước tiếp theo. Mỗi phiên 3–5 bài là vừa; nhiều hơn thì chất lượng giảm ở các bài cuối.

### Giai đoạn 4, 5, 6: Nội dung chặng 2, 3, 4

> Viết các bài học của bước N theo LESSONS.md, đúng khuôn đang có. Dùng lại view có sẵn, chỉ thêm view mới khi thật sự cần.

Chỉ cần đi trước chỗ đang học một bước, không cần xong hết web mới bắt đầu học.

### Giai đoạn 7: Ôn tập và hoàn thiện

> Làm giai đoạn 7: trang ôn tập theo mục 4, tìm kiếm bài học, và rà lại toàn bộ bài học theo danh sách ở mục 11.

Có thể làm sớm hơn, khi đã có khoảng 20 bài tập được đánh dấu.

## 11. Rà một bài học trước khi commit

- Đọc riêng phần hình và các câu `note` có hiểu được cơ chế không?
- Có chỗ nào giải hộ một bài trong 150 không? Đối chiếu mục **Không được lộ**.
- Code C# biên dịch và qua test chưa?
- Độ phức tạp ghi đúng chưa, kể cả bộ nhớ của đệ quy?
- Có câu nào chỉ nói lại câu trước hoặc nói chung chung không? Bỏ.
- Ca rỗng, một phần tử, trùng nhau chạy trên hình có ổn không?

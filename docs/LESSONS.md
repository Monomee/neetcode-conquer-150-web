# Nội dung 60 bài học

Đặc tả cho từng trang bài học. Cấu trúc trang và luật viết nằm trong `PLAN.md`. Thứ tự dưới đây là thứ tự học.

- **Ví dụ**: bài toán dùng để minh họa và viết code C# đầy đủ. Các ví dụ này đều nằm ngoài danh sách 150.
- **Không được lộ**: những bài trong danh sách 150 dùng gần như nguyên kỹ thuật của bài học. Bài học chỉ dạy cơ chế bằng hình và mã giả, tuyệt đối không viết code C# giải các bài này.

## Bước 1. Arrays & Hashing

### 1. Big-O: đo độ tốn kém của thuật toán

`big-o` · Arrays & Hashing · bổ sung

- **Ý chính:** Đếm số phép tính theo n; O(1), O(log n), O(n), O(n log n), O(n²), O(2ⁿ); bỏ hằng số; bộ nhớ phụ; đọc ràng buộc đề để đoán độ phức tạp cần đạt (n ≤ 10⁵ thì O(n²) là quá chậm).
- **Minh họa tương tác:** Kéo thanh n, các đường tăng trưởng vẽ lại và hiện số phép tính thật của từng loại.
- **Ví dụ:** So sánh tìm phần tử lớn nhất, xét mọi cặp, và chia đôi liên tiếp.
- **C# và lỗi hay gặp:** Bảng tra: n tối đa → độ phức tạp chấp nhận được. Nói rõ khác nhau giữa trung bình, xấu nhất và khấu hao.
- **Trong Unity:** Update() chạy 60 lần mỗi giây: vòng lặp O(n²) trên 1.000 enemy là 60 triệu phép tính mỗi giây.

### 2. Bộ đồ nghề C# để làm thuật toán

`csharp-collections` · Arrays & Hashing · bổ sung

- **Ý chính:** int[], List\<T>, Dictionary, HashSet, Stack, Queue, LinkedList, PriorityQueue, SortedDictionary; string bất biến và StringBuilder; Array.Sort với comparer; c - 'a'; tuple.
- **Minh họa tương tác:** Bảng bấm chọn: chọn thao tác (thêm cuối, tìm, xóa đầu…), các collection sáng lên theo chi phí.
- **Ví dụ:** Viết cùng một việc nhỏ (đếm số lần xuất hiện) bằng 3 collection khác nhau rồi so chi phí.
- **C# và lỗi hay gặp:** PriorityQueue là min-heap, phần tử bằng ưu tiên không giữ thứ tự vào. Không dùng (a, b) => a - b khi có thể tràn số, dùng a.CompareTo(b). TryGetValue, GetValueOrDefault.
- **Trong Unity:** Unity chưa có sẵn PriorityQueue nếu dùng .NET Standard 2.1, nên biết tự viết heap (học ở chủ đề Heap).

### 3. Mảng động: List\<T> hoạt động thế nào

`dynamic-arrays` · Arrays & Hashing · NeetCode Prerequisites

- **Ý chính:** Mảng tĩnh là ô nhớ liền nhau; Count và Capacity; đầy thì cấp mảng mới gấp đôi rồi chép; Add khấu hao O(1); chèn/xóa giữa O(n).
- **Minh họa tương tác:** Bấm Add liên tục: ô được lấp dần, khi đầy thì mảng mới hiện ra và từng phần tử chạy sang. Có bộ đếm số lần chép.
- **Ví dụ:** Tự viết MyList với Add, RemoveAt, Insert.
- **C# và lỗi hay gặp:** RemoveAt(0) trong vòng lặp thành O(n²). Đặt sẵn capacity khi biết trước kích thước. Xóa khi đang duyệt thì duyệt ngược.
- **Trong Unity:** List tăng capacity sinh rác cho GC: đặt sẵn capacity cho danh sách đạn, enemy.

### 4. Dùng hash: đổi bộ nhớ lấy tốc độ

`hash-usage` · Arrays & Hashing · NeetCode Prerequisites

- **Ý chính:** 4 kiểu dùng: đã gặp chưa (HashSet), đếm số lần, tra ngược từ giá trị ra vị trí, gom nhóm theo khóa. Cách nghĩ: 'mình đang tìm lại thứ gì đã đi qua?'
- **Minh họa tương tác:** Duyệt mảng, mỗi phần tử bay vào ô của bảng tra; phần tử trùng thì ô nhấp nháy.
- **Ví dụ:** Ký tự đầu tiên không lặp trong chuỗi; giao của hai mảng.
- **C# và lỗi hay gặp:** Khóa ghép: tuple hoặc string. int[] làm khóa bị so theo tham chiếu nên không khớp.
- **Trong Unity:** Tra prefab theo id bằng Dictionary thay vì duyệt List mỗi lần spawn.
- **Không được lộ:** Contains Duplicate, Two Sum

### 5. Bên trong Dictionary

`hash-implementation` · Arrays & Hashing · NeetCode Prerequisites

- **Ý chính:** Hàm băm → chỉ số bucket; va chạm; nối chuỗi (chaining); load factor; giãn bảng và băm lại; vì sao trung bình O(1) mà xấu nhất O(n).
- **Minh họa tương tác:** Gõ khóa, xem khóa đi qua hàm băm rơi vào bucket nào; cố tình tạo va chạm; bảng giãn khi quá đầy.
- **Ví dụ:** Tự viết MyHashMap bằng mảng các danh sách.
- **C# và lỗi hay gặp:** Ghi đè Equals thì phải ghi đè GetHashCode. Struct dùng làm khóa nên cài IEquatable\<T>.

### 6. Mảng cộng dồn (prefix sum)

`prefix-sums` · Arrays & Hashing · NeetCode Prerequisites

- **Ý chính:** prefix[i] là tổng của i phần tử đầu; tổng đoạn [l, r] = prefix[r+1] - prefix[l]; biến thể từ phải sang (suffix); prefix sum kết hợp Dictionary.
- **Minh họa tương tác:** Kéo chọn đoạn [l, r] trên mảng, hai cột prefix sáng lên và phép trừ hiện ra.
- **Ví dụ:** Trả lời nhiều câu hỏi tổng đoạn; đếm đoạn con có tổng bằng k.
- **C# và lỗi hay gặp:** Cho prefix dài n + 1 với prefix[0] = 0 để khỏi xét riêng l = 0. Dùng long khi tổng có thể tràn.

## Bước 2. Two Pointers

### 7. Hai con trỏ

`two-pointers` · Two Pointers · NeetCode Prerequisites

- **Ý chính:** Hai kiểu: đi từ hai đầu vào giữa, và đi cùng chiều (đọc/ghi). Mỗi bước phải chỉ ra được vì sao loại được một phía. Vì sao thường cần mảng đã sắp xếp.
- **Minh họa tương tác:** Hai mũi tên L, R trên mảng; phần bị loại mờ đi kèm một dòng lý do.
- **Ví dụ:** Bình phương các số trong mảng đã sắp xếp; xóa phần tử trùng tại chỗ trong mảng đã sắp xếp.
- **C# và lỗi hay gặp:** Phân biệt while (l < r) với l <= r. Bỏ qua phần tử trùng đúng chỗ.
- **Trong Unity:** Kiểu đọc/ghi giống dọn các phần tử null khỏi danh sách enemy mà không tạo danh sách mới.
- **Không được lộ:** Valid Palindrome, Two Sum II Input Array Is Sorted

## Bước 3. Stack

### 8. Stack: vào sau ra trước

`stacks` · Stack · NeetCode Prerequisites

- **Ý chính:** Push, Pop, Peek O(1); dấu hiệu: thứ gần nhất cần xử lý trước, cấu trúc lồng nhau, cần quay lui một bước.
- **Minh họa tương tác:** Chồng đĩa: đẩy vào, lấy ra, kèm dòng thao tác.
- **Ví dụ:** Xóa các cặp ký tự giống nhau đứng cạnh; lịch sử Undo.
- **C# và lỗi hay gặp:** Pop khi rỗng ném ngoại lệ: dùng TryPop hoặc kiểm tra Count.
- **Trong Unity:** Stack màn hình UI: mở popup thì Push, bấm Back thì Pop.

### 9. Stack đơn điệu

`monotonic-stack` · Stack · bổ sung

- **Ý chính:** Giữ stack luôn tăng hoặc luôn giảm; phần tử mới đẩy ra những phần tử vừa tìm được đáp án; vì sao tổng vẫn O(n) dù có vòng while lồng trong for.
- **Minh họa tương tác:** Cột cao thấp đi từ trái sang; cột mới đẩy các cột thấp hơn khỏi stack, mỗi lần đẩy hiện mũi tên nối đến đáp án.
- **Ví dụ:** Phần tử lớn hơn kế tiếp giữa hai mảng (Next Greater Element I).
- **C# và lỗi hay gặp:** Lưu chỉ số thay vì giá trị. Bảng chọn: tìm lớn hơn/nhỏ hơn × kế trái/kế phải → stack tăng hay giảm, so sánh nghiêm ngặt hay không.
- **Không được lộ:** Daily Temperatures

## Bước 4. Sliding Window

### 10. Cửa sổ trượt độ dài cố định

`sliding-window-fixed` · Sliding Window · NeetCode Prerequisites

- **Ý chính:** Thêm một phần tử bên phải, bỏ một phần tử bên trái, cập nhật kết quả thay vì tính lại cả đoạn.
- **Minh họa tương tác:** Khung dài k trượt trên mảng, phần tử vào màu xanh, phần tử ra màu đỏ, tổng cập nhật.
- **Ví dụ:** Trung bình lớn nhất của đoạn dài k.
- **C# và lỗi hay gặp:** Thứ tự: thêm → đủ k thì ghi nhận → bỏ. Lệch một ô là lỗi hay gặp nhất.
- **Trong Unity:** FPS trung bình của 60 frame gần nhất.

### 11. Cửa sổ trượt co giãn

`sliding-window-variable` · Sliding Window · NeetCode Prerequisites

- **Ý chính:** Mở rộng R đến khi vi phạm, rồi co L đến khi hợp lệ; tìm dài nhất và tìm ngắn nhất cập nhật đáp án ở hai chỗ khác nhau; điều kiện phải 'co lại thì chỉ tốt lên'.
- **Minh họa tương tác:** Hai mép kéo độc lập, thanh trạng thái hợp lệ/vi phạm đổi màu, bộ đếm trong cửa sổ hiện bên cạnh.
- **Ví dụ:** Đoạn ngắn nhất có tổng ≥ target với các số dương.
- **C# và lỗi hay gặp:** Nêu phản ví dụ có số âm: vì sao kỹ thuật này hỏng.

## Bước 5. Ma trận

### 12. Ma trận: tọa độ, lớp và biến đổi tại chỗ

`matrix-inplace` · Math & Geometry · bổ sung

- **Ý chính:** Hàng/cột; đường chéo r - c và r + c; chuyển vị; đi theo lớp với bốn biên; dùng chính ma trận để ghi chú.
- **Minh họa tương tác:** Lưới đánh số, bấm phép biến đổi thì ô bay đến chỗ mới; hiện công thức tọa độ.
- **Ví dụ:** Chuyển vị ma trận; tổng hai đường chéo.
- **C# và lỗi hay gặp:** Dạy từng phép biến đổi riêng, không ghép thành lời giải xoay ảnh.
- **Trong Unity:** Xoay khối gạch trong game xếp hình.

## Bước 6. Binary Search

### 13. Tìm nhị phân trên mảng

`search-array` · Binary Search · NeetCode Prerequisites

- **Ý chính:** Mỗi bước bỏ một nửa; giữ một điều luôn đúng về đoạn [l, r]; tìm vị trí đầu tiên thỏa điều kiện (lower bound).
- **Minh họa tương tác:** Mảng đã sắp xếp, nửa bị loại mờ đi; hiện l, r, mid và số bước so với duyệt lần lượt.
- **Ví dụ:** Vị trí chèn; vị trí đầu và cuối của một giá trị lặp.
- **C# và lỗi hay gặp:** mid = l + (r - l) / 2. Chỉ dùng một mẫu xuyên suốt cả trang để khỏi lẫn. Dấu hiệu lặp vô hạn.
- **Không được lộ:** Binary Search

### 14. Tìm nhị phân trên đáp án

`search-range` · Binary Search · NeetCode Prerequisites

- **Ý chính:** Khi đáp án là một số và 'x được thì x + 1 cũng được': đoán một đáp án rồi kiểm tra, thay vì tìm trực tiếp.
- **Minh họa tương tác:** Trục số chia hai màu không được/được; người học đoán, vùng thu hẹp dần về ranh giới.
- **Ví dụ:** Căn bậc hai nguyên; trò đoán số.
- **C# và lỗi hay gặp:** Ba câu hỏi: khoảng đáp án là gì, hàm kiểm tra là gì, có đơn điệu không. Phép nhân cần long.
- **Trong Unity:** Tìm số enemy lớn nhất mà vẫn giữ 60 FPS.

### 15. Mảng sắp xếp bị xoay

`rotated-array` · Binary Search · bổ sung

- **Ý chính:** Mảng xoay gồm hai đoạn tăng; cắt ở mid thì luôn có ít nhất một nửa đã sắp xếp; so với đầu mút để biết là nửa nào.
- **Minh họa tương tác:** Vẽ mảng thành đồ thị hai dốc, kéo điểm xoay, đặt mid và tô nửa đã sắp xếp.
- **Ví dụ:** Tìm đỉnh của mảng hình núi (Peak Index in a Mountain Array).
- **C# và lỗi hay gặp:** Chỉ dạy cách nhận ra nửa đã sắp xếp, không viết lời giải tìm min hay tìm target.
- **Không được lộ:** Find Minimum in Rotated Sorted Array, Search in Rotated Sorted Array

## Bước 7. Linked List

### 16. Danh sách liên kết đơn

`singly-linked-lists` · Linked List · NeetCode Prerequisites

- **Ý chính:** Node và next; duyệt; chèn/xóa O(1) khi đã đứng đúng chỗ; nút giả (dummy) để khỏi xét riêng đầu danh sách; vẽ ra giấy trước khi code.
- **Minh họa tương tác:** Các ô nối bằng mũi tên; mỗi dòng code đổi đúng một mũi tên; nút mất liên kết rơi xuống.
- **Ví dụ:** Xóa mọi nút có giá trị cho trước; chèn vào vị trí k.
- **C# và lỗi hay gặp:** Lưu next trước khi đổi liên kết. Node là class nên gán là gán tham chiếu, không phải chép.

### 17. Con trỏ nhanh và chậm

`fast-slow-pointers` · Linked List · NeetCode Prerequisites

- **Ý chính:** Nhanh đi 2, chậm đi 1: tìm điểm giữa; có vòng thì chắc chắn gặp nhau; giữ khoảng cách cố định giữa hai con trỏ.
- **Minh họa tương tác:** Hai con vật chạy trên danh sách, bật/tắt vòng, hiện khoảng cách giảm 1 mỗi bước.
- **Ví dụ:** Tìm nút giữa danh sách.
- **C# và lỗi hay gặp:** Kiểm tra fast != null && fast.next != null theo đúng thứ tự. Giải thích trực giác vì sao gặp nhau, để người học tự viết phần phát hiện vòng.
- **Không được lộ:** Linked List Cycle, Find the Duplicate Number

### 18. Danh sách liên kết đôi

`doubly-linked-lists` · Linked List · NeetCode Prerequisites

- **Ý chính:** Có prev nên xóa O(1) khi cầm sẵn nút; hai nút canh ở đầu và cuối; ghép với Dictionary để vừa tra nhanh vừa giữ thứ tự.
- **Minh họa tương tác:** Xóa và chèn, bốn mũi tên cập nhật theo từng bước.
- **Ví dụ:** Lịch sử trình duyệt: visit, back, forward.
- **C# và lỗi hay gặp:** Thứ tự cập nhật liên kết. Có thể dùng LinkedList\<T> và LinkedListNode\<T>, nhưng tự viết một lần cho hiểu.

## Bước 8. Phép toán bit

### 19. Phép toán bit

`bit-operations` · Bit Manipulation · NeetCode Prerequisites

- **Ý chính:** AND, OR, XOR, NOT, dịch trái/phải; bật, tắt, kiểm tra một bit; XOR với chính nó bằng 0; bù hai; n & (n - 1) xóa bit 1 thấp nhất.
- **Minh họa tương tác:** Hai hàng 8 công tắc bấm được, chọn phép toán, hàng kết quả cập nhật ngay.
- **Ví dụ:** Kiểm tra lũy thừa của 2; bật/tắt quyền bằng mask.
- **C# và lỗi hay gặp:** Dịch phải số âm giữ dấu: dùng uint hoặc >>> (C# 11). Ưu tiên toán tử: luôn đặt ngoặc (x & 1) == 0.
- **Trong Unity:** LayerMask: 1 << layer.
- **Không được lộ:** Number of 1 Bits

## Bước 9. Trees 1: đệ quy và DFS

### 20. Đệ quy và call stack

`recursion` · Trees · bổ sung

- **Ý chính:** Trường hợp dừng, bước thu nhỏ, tin rằng lời gọi con làm đúng; call stack; việc làm trước và sau lời gọi con khác nhau thế nào.
- **Minh họa tương tác:** Các khung hàm chồng lên khi gọi và gỡ xuống khi trả về, cây lời gọi mọc song song.
- **Ví dụ:** Tổng mảng, Fibonacci, Tháp Hà Nội.
- **C# và lỗi hay gặp:** Thiếu trường hợp dừng gây StackOverflowException, C# không catch được. Đệ quy sâu khoảng 10⁴–10⁵ tầng là rủi ro.
- **Trong Unity:** Duyệt mọi Transform con trong Hierarchy.

### 21. Cây nhị phân: từ vựng và cách biểu diễn

`binary-tree-basics` · Trees · bổ sung

- **Ý chính:** Gốc, lá, độ sâu, độ cao; cây đầy, cân bằng, lệch; class TreeNode; đọc input dạng mảng [1,2,3,null,4].
- **Minh họa tương tác:** Gõ mảng input, cây vẽ ra ngay; bấm một nút để xem độ sâu, độ cao và cây con.
- **Ví dụ:** Đếm số lá; tổng các lá trái.
- **C# và lỗi hay gặp:** Độ cao h quyết định bộ nhớ đệ quy: cân bằng là log n, lệch là n.
- **Trong Unity:** Hierarchy của scene là một cây (nhiều nhánh).

### 22. DFS trên cây: trước, giữa, sau

`depth-first-search` · Trees · NeetCode Prerequisites

- **Ý chính:** Preorder, inorder, postorder; dòng xử lý đặt ở đâu quyết định thông tin chảy từ trên xuống hay từ dưới lên; hai kiểu hàm: truyền xuống qua tham số, trả lên qua giá trị trả về.
- **Minh họa tương tác:** Cùng một cây, đổi ba kiểu duyệt; con trỏ đi quanh cây và ghi thứ tự.
- **Ví dụ:** Có đường từ gốc tới lá với tổng cho trước không (Path Sum).
- **C# và lỗi hay gặp:** Câu hỏi mẫu trước mỗi bài: nút này cần gì từ con, và trả gì cho cha? Khi giá trị trả về khác đáp án thì dùng biến ngoài.
- **Không được lộ:** Maximum Depth of Binary Tree

### 23. Hàng đợi hai đầu đơn điệu

`monotonic-deque` · Sliding Window · bổ sung

- **Ý chính:** Giữ các ứng viên max theo thứ tự giảm dần; phần tử hết hạn ra ở đầu, phần tử thua ra ở cuối.
- **Minh họa tương tác:** Cửa sổ trượt phía trên, deque phía dưới; ghi rõ mỗi phần tử bị loại vì hết hạn hay vì thua.
- **Ví dụ:** Đoạn dài nhất có chênh lệch max - min ≤ limit (dùng hai deque).
- **C# và lỗi hay gặp:** C# không có Deque: dùng LinkedList\<int> hoặc int[] với hai chỉ số. Lưu chỉ số để biết hết hạn.
- **Không được lộ:** Sliding Window Maximum

## Bước 10. Trees 2: BFS và cây tìm kiếm

### 24. BFS: duyệt theo tầng

`breadth-first-search` · Trees · NeetCode Prerequisites

- **Ý chính:** Queue; chốt số phần tử của tầng trước khi duyệt; BFS gặp đích sớm nhất ở độ sâu nhỏ nhất.
- **Minh họa tương tác:** Cây sáng theo từng tầng, hàng đợi bên dưới tô màu theo tầng.
- **Ví dụ:** Độ sâu nhỏ nhất của cây; trung bình mỗi tầng.
- **C# và lỗi hay gặp:** int size = queue.Count phải lấy trước vòng for.
- **Không được lộ:** Binary Tree Level Order Traversal

### 25. Cây tìm kiếm nhị phân: tìm, chèn, xóa

`bst-insert-remove` · Trees · NeetCode Prerequisites

- **Ý chính:** Cả cây con trái < nút < cả cây con phải; tìm và chèn O(h); xóa có 3 trường hợp, trường hợp hai con dùng nút nhỏ nhất bên phải; inorder cho ra dãy tăng.
- **Minh họa tương tác:** Gõ số để chèn/tìm/xóa, đường đi sáng lên; xóa nút có hai con thì thấy nút thay thế chạy lên.
- **Ví dụ:** Insert into a BST và Delete Node in a BST.
- **C# và lỗi hay gặp:** Lỗi hiểu phổ biến: chỉ so nút với hai con trực tiếp là chưa đủ.

### 26. DFS không đệ quy

`iterative-dfs` · Trees · NeetCode Prerequisites

- **Ý chính:** Tự giữ stack thay cho call stack; vì sao đẩy con phải trước; inorder bằng stack.
- **Minh họa tương tác:** Call stack của bản đệ quy và Stack của bản lặp chạy song song.
- **Ví dụ:** Duyệt inorder bằng Stack\<TreeNode>.
- **C# và lỗi hay gặp:** Dừng giữa chừng dễ hơn đệ quy.

### 27. Tập hợp và từ điển có thứ tự

`bst-sets-maps` · Trees · NeetCode Prerequisites

- **Ý chính:** Cây tự cân bằng giữ O(log n); SortedSet và SortedDictionary; khi nào cần thứ tự thay vì hash.
- **Minh họa tương tác:** Chèn dãy tăng vào BST thường (thành đường thẳng) và cây cân bằng, so chiều cao.
- **Ví dụ:** Bảng điểm luôn sắp thứ tự; tìm giá trị gần nhất với x.
- **C# và lỗi hay gặp:** SortedSet có Min, Max, GetViewBetween. SortedList chèn O(n). Không cần tự cài cây đỏ đen.
- **Trong Unity:** Bảng xếp hạng cập nhật liên tục.

## Bước 11. Heap / Priority Queue

### 28. Heap là gì

`heap-properties` · Heap / Priority Queue · NeetCode Prerequisites

- **Ý chính:** Cha luôn ≤ con (min-heap); cây gần đầy nên cất được trong mảng; công thức chỉ số cha/con; heap không phải mảng đã sắp xếp.
- **Minh họa tương tác:** Cây và mảng cạnh nhau, rê chuột vào nút thì ô mảng tương ứng sáng.
- **Ví dụ:** Kiểm tra một mảng có phải min-heap không.
- **C# và lỗi hay gặp:** Chỉ số từ 0: trái 2i+1, phải 2i+2, cha (i-1)/2.

### 29. Thêm và lấy khỏi heap

`heap-push-pop` · Heap / Priority Queue · NeetCode Prerequisites

- **Ý chính:** Push rồi đẩy lên; Pop đưa phần tử cuối lên gốc rồi đẩy xuống; đều O(log n); giữ heap kích thước k để tìm k phần tử lớn nhất.
- **Minh họa tương tác:** Phần tử nổi lên/chìm xuống từng bước, đổi chỗ đồng thời ở cây và mảng.
- **Ví dụ:** Tự viết MinHeap; ghép các đoạn dây với chi phí nhỏ nhất.
- **C# và lỗi hay gặp:** Max-heap: đảo dấu ưu tiên hoặc dùng Comparer\<int>.Create((a, b) => b.CompareTo(a)). Muốn k lớn nhất thì dùng MIN-heap, giải thích kỹ vì hay nhầm.
- **Trong Unity:** Hàng đợi sự kiện theo thời gian, open list của A*.

### 30. Dựng heap trong O(n) và heap sort

`heapify` · Heap / Priority Queue · NeetCode Prerequisites

- **Ý chính:** Đẩy xuống từ nút trong cuối cùng về gốc; vì sao là O(n) chứ không phải O(n log n); heap sort.
- **Minh họa tương tác:** Chạy heapify từng nút, bên cạnh là số bước của mỗi tầng.
- **Ví dụ:** Heap sort một mảng.
- **C# và lỗi hay gặp:** PriorityQueue có hàm dựng nhận sẵn danh sách và EnqueueRange, nhanh hơn Enqueue từng cái.

### 31. Sắp xếp: merge sort, quick sort và quickselect

`sorting` · Heap / Priority Queue · bổ sung

- **Ý chính:** Chia để trị; merge hai dãy đã sắp; phân hoạch quanh pivot; ổn định hay không; vì sao so sánh thì không nhanh hơn O(n log n).
- **Minh họa tương tác:** Cột cao thấp, đổi giữa merge sort và quick sort trên cùng dữ liệu, đếm số lần so sánh.
- **Ví dụ:** Sort an Array; Sort Colors.
- **C# và lỗi hay gặp:** Array.Sort không ổn định, LINQ OrderBy thì ổn định. Pivot ngẫu nhiên tránh trường hợp xấu. Với quickselect chỉ dạy bước phân hoạch và nửa nào bị bỏ.
- **Không được lộ:** Kth Largest Element in an Array

## Bước 12. Số học

### 32. Số học cho thuật toán

`number-math` · Math & Geometry · bổ sung

- **Ý chính:** Tách chữ số bằng % 10 và / 10; số lưu trong mảng và nhớ; tràn số int; bình phương dần; ƯCLN.
- **Minh họa tương tác:** Số được tách từng chữ số vào ô; nhánh bên cạnh cho thấy 13 lần cộng rút còn vài bước gấp đôi.
- **Ví dụ:** Đếm chữ số; ƯCLN Euclid; nhân hai số bằng cách gấp đôi rồi cộng.
- **C# và lỗi hay gặp:** -int.MinValue vẫn là số âm: đổi sang long trước. % với số âm trong C# cho kết quả âm.

## Bước 13. Backtracking

### 33. Quay lui: thử, đi tiếp, trả lại

`tree-maze` · Backtracking · NeetCode Prerequisites

- **Ý chính:** Mê cung trên cây: đi vào, sai thì lùi; khuôn chọn → đệ quy → bỏ chọn; vì sao phải bỏ chọn.
- **Minh họa tương tác:** Đi trong mê cung, đường đang giữ hiện bên cạnh, ngõ cụt thì phần tử cuối bị gỡ.
- **Ví dụ:** Liệt kê mọi đường từ gốc tới lá có tổng cho trước (Path Sum II).
- **C# và lỗi hay gặp:** Lưu kết quả phải chép: new List\<int>(path). Quên chép là lỗi số một.

### 34. Cây quyết định: lấy hay không lấy

`subsets` · Backtracking · NeetCode Prerequisites

- **Ý chính:** Mỗi phần tử hai nhánh nên có 2ⁿ lá; vẽ cây trước khi code; xử lý trùng bằng cách sắp xếp rồi bỏ qua phần tử giống nhau cùng tầng.
- **Minh họa tương tác:** Cây quyết định mọc dần theo bước chạy, lá là kết quả.
- **Ví dụ:** Sinh mọi chuỗi nhị phân độ dài n.
- **C# và lỗi hay gặp:** Độ phức tạp O(n·2ⁿ) vì còn công chép.
- **Trong Unity:** Liệt kê các tổ hợp nâng cấp có thể chọn.
- **Không được lộ:** Subsets, Subsets II

### 35. Tổ hợp và cắt nhánh

`combinations` · Backtracking · NeetCode Prerequisites

- **Ý chính:** Vòng for từ start để không lặp thứ tự; cắt nhánh sớm khi chắc chắn hỏng; dùng lại phần tử hay không là khác nhau ở start = i hay i + 1.
- **Minh họa tương tác:** Cây tổ hợp, bật/tắt cắt nhánh để thấy số nút giảm.
- **Ví dụ:** Chọn k số từ 1 đến n (Combinations).
- **C# và lỗi hay gặp:** Bảng phân biệt: tập con, tổ hợp, hoán vị, có dùng lại, có trùng.

### 36. Hoán vị và đánh dấu đã dùng

`permutations` · Backtracking · NeetCode Prerequisites

- **Ý chính:** Thứ tự có ý nghĩa nên mỗi tầng xét lại mọi phần tử chưa dùng; mảng used; đánh dấu rồi bỏ đánh dấu cũng dùng được trên lưới ô.
- **Minh họa tương tác:** Các ô trống lần lượt được điền, phần tử đã dùng mờ đi, lùi lại thì sáng lên.
- **Ví dụ:** Xếp 3 người vào 3 ghế có điều kiện cấm ngồi cạnh nhau.
- **C# và lỗi hay gặp:** n! tăng rất nhanh: n = 10 đã hơn 3,6 triệu.
- **Không được lộ:** Permutations

## Bước 14. Tries

### 37. Trie: cây tiền tố

`trie` · Tries · NeetCode Prerequisites

- **Ý chính:** Mỗi cạnh một ký tự, tiền tố chung dùng chung đường; cờ kết thúc từ; so với HashSet khi cần tìm theo tiền tố.
- **Minh họa tương tác:** Gõ từ để thêm vào cây; gõ tiền tố thì nhánh khớp sáng lên và gợi ý hiện ra.
- **Ví dụ:** Đếm số từ có chung một tiền tố; gợi ý từ khi gõ.
- **C# và lỗi hay gặp:** Con lưu bằng TrieNode[26] hay Dictionary\<char, TrieNode>. Dạy cấu trúc nút và cách đi bằng mã giả, để người học tự viết class.
- **Trong Unity:** Gợi ý lệnh trong console của game.
- **Không được lộ:** Implement Trie Prefix Tree

### 38. Hai heap giữ hai nửa

`two-heaps` · Heap / Priority Queue · NeetCode Prerequisites

- **Ý chính:** Một max-heap cho nửa nhỏ, một min-heap cho nửa lớn; giữ cân bằng số lượng; mỗi lần chỉ cần biết hai đỉnh.
- **Minh họa tương tác:** Hai heap đối đỉnh như đồng hồ cát, số mới rơi vào một bên rồi cân bằng lại.
- **Ví dụ:** Bài toán IPO: chọn dự án theo vốn (một heap theo vốn, một heap theo lãi).
- **C# và lỗi hay gặp:** Chỉ dạy điều kiện cân bằng, không viết hàm tính trung vị.
- **Không được lộ:** Find Median From Data Stream

## Bước 15. Graphs 1: duyệt đồ thị và lưới

### 39. Đồ thị: đỉnh, cạnh và cách nhìn ra đồ thị

`intro-to-graphs` · Graphs · NeetCode Prerequisites

- **Ý chính:** Có hướng/vô hướng, có trọng số, chu trình, liên thông; cây là đồ thị đặc biệt; nhận ra đồ thị ẩn trong đề (lưới ô, từ khác nhau một chữ, môn học tiên quyết).
- **Minh họa tương tác:** Bảng vẽ đồ thị: thêm đỉnh, nối cạnh, bật hướng; nhãn liên thông/có chu trình tự cập nhật.
- **Ví dụ:** Tìm người mà ai cũng tin (Town Judge).
- **C# và lỗi hay gặp:** Bảng độ phức tạp theo V và E.
- **Trong Unity:** NavMesh, bản đồ phòng, cây kỹ năng đều là đồ thị.

### 40. Danh sách kề, DFS và BFS trên đồ thị

`adjacency-list` · Graphs · NeetCode Prerequisites

- **Ý chính:** Từ danh sách cạnh dựng danh sách kề; ma trận kề và khi nào dùng; bắt buộc có visited; DFS hay BFS.
- **Minh họa tương tác:** Bên trái là đồ thị, bên phải là Dictionary/mảng danh sách kề, chạy DFS/BFS thì cả hai cùng sáng.
- **Ví dụ:** Có đường từ a đến b không (Find if Path Exists).
- **C# và lỗi hay gặp:** Đánh dấu visited lúc đưa vào queue, không phải lúc lấy ra. Khi đỉnh là 0..n-1 dùng List\<int>[] cho nhanh.

### 41. DFS trên lưới

`matrix-dfs` · Graphs · NeetCode Prerequisites

- **Ý chính:** Ô là đỉnh, 4 hướng là cạnh; kiểm tra biên trước; đánh dấu tại chỗ hay dùng visited; mẹo đi từ biên vào trong.
- **Minh họa tương tác:** Bấm vẽ lưới, chọn ô bắt đầu, màu loang theo DFS kèm độ sâu đệ quy.
- **Ví dụ:** Tô màu loang (Flood Fill).
- **C# và lỗi hay gặp:** Mảng hướng int[] dr = {1,-1,0,0}. DFS không cho đường ngắn nhất.
- **Trong Unity:** Thùng sơn trong trình vẽ, tìm nhóm khối cùng màu trong game xếp hình.

### 42. BFS trên lưới và BFS nhiều nguồn

`matrix-bfs` · Graphs · NeetCode Prerequisites

- **Ý chính:** BFS cho đường ngắn nhất khi mỗi bước cùng giá; cho nhiều nguồn vào hàng đợi cùng lúc; đếm số vòng = khoảng cách.
- **Minh họa tương tác:** Sóng loang từ một hoặc nhiều nguồn, mỗi ô ghi khoảng cách.
- **Ví dụ:** Đường ngắn nhất trong lưới nhị phân; khoảng cách tới số 0 gần nhất (01 Matrix).
- **C# và lỗi hay gặp:** Lỗi hay gặp: đếm thừa một vòng cuối.
- **Trong Unity:** Vùng di chuyển của nhân vật trong game theo lượt.

## Bước 16. Graphs 2: thứ tự và nhóm

### 43. Sắp xếp topo

`topological-sort` · Graphs · NeetCode Prerequisites

- **Ý chính:** Thứ tự làm việc khi có việc phải xong trước; Kahn: lấy dần đỉnh không còn ai chặn; DFS ba trạng thái để thấy chu trình.
- **Minh họa tương tác:** Đồ thị công việc, đỉnh có bậc vào 0 được lấy ra, các mũi tên biến mất; thêm chu trình thì thuật toán kẹt.
- **Ví dụ:** Thứ tự mặc đồ buổi sáng; tìm các đỉnh an toàn (Eventual Safe States).
- **C# và lỗi hay gặp:** Số đỉnh lấy ra < n nghĩa là có chu trình. NeetCode xếp bài này ở Advanced Graphs, ở đây kéo lên vì Course Schedule cần dùng.
- **Trong Unity:** Cây công nghệ, thứ tự khởi tạo các hệ thống.
- **Không được lộ:** Course Schedule, Course Schedule II

### 44. Union-Find: gộp nhóm

`union-find` · Graphs · bổ sung

- **Ý chính:** Mỗi nhóm một đại diện; Find leo lên gốc; Union nối hai gốc; nén đường và nối theo kích thước.
- **Minh họa tương tác:** Các đỉnh rời, bấm nối thì hai nhóm hợp màu; cây cha con hiện bên cạnh, bật/tắt nén đường.
- **Ví dụ:** Đếm số tỉnh (Number of Provinces).
- **C# và lỗi hay gặp:** Union hai đỉnh đã cùng gốc nghĩa là cạnh đó tạo chu trình. Bài này mở đường cho Kruskal.
- **Trong Unity:** Gộp các vùng nối liền khi người chơi xây thêm đường.

## Bước 17. 1-D Dynamic Programming

### 45. Quy hoạch động một chiều

`dp-1d` · 1-D Dynamic Programming · NeetCode Prerequisites

- **Ý chính:** Đệ quy → thấy tính lặp → ghi nhớ → bảng → chỉ giữ vài biến; 4 câu hỏi: trạng thái là gì, chuyển thế nào, trường hợp đầu, đáp án ở đâu.
- **Minh họa tương tác:** Cây Fibonacci bản thường và bản ghi nhớ đặt cạnh nhau, nút trùng cùng màu; sau đó bảng được điền từ trái.
- **Ví dụ:** Fibonacci và Tribonacci; tách số nguyên để tích lớn nhất (Integer Break).
- **C# và lỗi hay gặp:** Bắt đầu bằng đệ quy đúng rồi mới tối ưu. int? hoặc -1 cho ô chưa tính. Thêm mục 'trạng thái kết thúc tại i' vì nhiều bài cần.

### 46. Chuỗi đối xứng: nở từ tâm

`palindromes` · 1-D Dynamic Programming · NeetCode Prerequisites

- **Ý chính:** Có 2n - 1 tâm (lẻ và chẵn); nở ra hai bên khi còn khớp; liên hệ với bảng dp[l, r].
- **Minh họa tương tác:** Chọn tâm, hai mép nở dần, dừng khi khác nhau.
- **Ví dụ:** Với một tâm cho trước, tìm bán kính nở lớn nhất.
- **C# và lỗi hay gặp:** Dừng ở một tâm, để người học tự lặp qua mọi tâm.
- **Không được lộ:** Longest Palindromic Substring, Palindromic Substrings

### 47. Balo không giới hạn

`knapsack-unbounded` · 1-D Dynamic Programming · NeetCode Prerequisites

- **Ý chính:** Mỗi món lấy bao nhiêu lần cũng được; duyệt sức chứa tăng dần; đếm số cách thì thứ tự hai vòng lặp quyết định đếm tổ hợp hay hoán vị.
- **Minh họa tương tác:** Dãy ô sức chứa, mũi tên từ ô cũ sang ô mới, thấy cùng một món được dùng lại.
- **Ví dụ:** Cắt thanh gỗ bán được giá cao nhất; Perfect Squares.
- **C# và lỗi hay gặp:** Giá trị vô cực: không cộng 1 vào int.MaxValue. NeetCode xếp ở 2-D DP, ở đây kéo lên vì Coin Change cần.

### 48. Balo 0/1

`knapsack-01` · 1-D Dynamic Programming · NeetCode Prerequisites

- **Ý chính:** Mỗi món tối đa một lần; bảng món × sức chứa; nén về một chiều thì duyệt sức chứa giảm dần.
- **Minh họa tương tác:** Bảng 2D được điền, mỗi ô chỉ hai nguồn: lấy và không lấy; đổi hướng duyệt để thấy sai ở đâu.
- **Ví dụ:** Balo cổ điển với khối lượng và giá trị.
- **C# và lỗi hay gặp:** So hướng duyệt với balo không giới hạn đặt cạnh nhau. Kéo lên từ 2-D DP vì Partition Equal Subset Sum cần.
- **Trong Unity:** Chọn trang bị trong giới hạn trọng lượng.

## Bước 18. Intervals

### 49. Làm việc với đoạn thời gian

`intervals` · Intervals · bổ sung

- **Ý chính:** Điều kiện giao nhau: a.start < b.end và b.start < a.end; sắp theo đầu hay theo cuối, mỗi cách trả lời loại câu hỏi nào; quét sự kiện vào/ra.
- **Minh họa tương tác:** Kéo các thanh trên trục thời gian, phần giao tự tô; vạch quét đi từ trái và đếm số đoạn đang mở.
- **Ví dụ:** Giao của hai lịch rảnh (Interval List Intersections).
- **C# và lỗi hay gặp:** Hỏi rõ chạm mép có tính là giao không. Array.Sort(arr, (x, y) => x[0].CompareTo(y[0])).
- **Trong Unity:** Các buff chồng thời gian lên nhau.

## Bước 19. Greedy

### 50. Thuật toán Kadane

`kadane` · Greedy · NeetCode Prerequisites

- **Ý chính:** Tại mỗi vị trí chọn đi tiếp hay bắt đầu lại; phần cộng dồn âm thì bỏ; đây vừa là tham lam vừa là DP một biến.
- **Minh họa tương tác:** Đường cộng dồn lên xuống, lúc âm thì cắt và bắt đầu lại.
- **Ví dụ:** Đoạn dao động dài nhất (Longest Turbulent Subarray).
- **C# và lỗi hay gặp:** Mảng toàn số âm là ca kiểm thử bắt buộc. Dạy câu hỏi 'đi tiếp hay bắt đầu lại' bằng hình, không viết code tổng lớn nhất.
- **Không được lộ:** Maximum Subarray

### 51. Tư duy tham lam và cách kiểm chứng

`greedy` · Greedy · bổ sung

- **Ý chính:** Chọn tốt nhất trước mắt chỉ đúng khi chứng minh được; lập luận đổi chỗ; cách tìm phản ví dụ nhỏ; khi hỏng thì chuyển sang DP.
- **Minh họa tương tác:** Đổi tiền với bộ xu {1, 3, 4} và số tiền 6: tham lam ra 3 đồng, tối ưu là 2.
- **Ví dụ:** Chia bánh (Assign Cookies); trả lại tiền thối (Lemonade Change).
- **C# và lỗi hay gặp:** Luôn thử phản ví dụ trước khi code. Nêu dạng 'giữ vị trí xa nhất tới được' bằng hình minh họa chung.

## Bước 20. Advanced Graphs

### 52. Dijkstra: đường ngắn nhất có trọng số

`dijkstra` · Advanced Graphs · NeetCode Prerequisites

- **Ý chính:** Luôn chốt đỉnh gần nhất chưa chốt; PriorityQueue; vì sao không dùng được với cạnh âm.
- **Minh họa tương tác:** Bản đồ có trọng số, bảng khoảng cách và heap cập nhật theo bước; đỉnh đã chốt đổi màu.
- **Ví dụ:** Đường tốn ít sức nhất trên lưới (Path With Minimum Effort).
- **C# và lỗi hay gặp:** PriorityQueue của C# không giảm được khóa: cứ đẩy thêm và bỏ qua bản cũ khi lấy ra.
- **Trong Unity:** A* là Dijkstra cộng ước lượng khoảng cách tới đích.

### 53. Prim: cây khung nhỏ nhất, mọc từ một đỉnh

`prim` · Advanced Graphs · NeetCode Prerequisites

- **Ý chính:** Nối mọi đỉnh với tổng nhỏ nhất; mỗi bước lấy cạnh rẻ nhất đi ra khỏi vùng đã nối; khác Dijkstra ở chỗ so cạnh, không so tổng đường.
- **Minh họa tương tác:** Vùng đã nối lớn dần, các cạnh ở biên sáng lên, cạnh rẻ nhất được chọn.
- **Ví dụ:** Kéo cáp nối 6 tòa nhà.
- **C# và lỗi hay gặp:** Đặt cạnh Dijkstra: chỉ khác một dòng ở phần ưu tiên.
- **Không được lộ:** Min Cost to Connect All Points

### 54. Kruskal: cây khung nhỏ nhất bằng cách xếp cạnh

`kruskal` · Advanced Graphs · NeetCode Prerequisites

- **Ý chính:** Sắp cạnh tăng dần, lấy cạnh nếu không tạo chu trình, dùng Union-Find; khi nào hơn Prim.
- **Minh họa tương tác:** Danh sách cạnh đã sắp ở bên, từng cạnh được nhận hoặc bị loại kèm lý do.
- **Ví dụ:** Cùng 6 tòa nhà của bài Prim để so kết quả.
- **C# và lỗi hay gặp:** Đồ thị dày nên dùng Prim, thưa nên dùng Kruskal.
- **Trong Unity:** Nối các phòng khi sinh dungeon ngẫu nhiên.

### 55. Bellman-Ford: nới cạnh theo vòng

`bellman-ford` · Advanced Graphs · bổ sung

- **Ý chính:** Sau vòng i có đường ngắn nhất dùng tối đa i cạnh; chịu được cạnh âm; phát hiện chu trình âm.
- **Minh họa tương tác:** Bảng khoảng cách theo vòng, ô vừa giảm nhấp nháy; so dùng bản sao và dùng thẳng một mảng.
- **Ví dụ:** Đồ thị 5 đỉnh có một cạnh âm.
- **C# và lỗi hay gặp:** Phải dùng bản sao của vòng trước nếu giới hạn số cạnh.
- **Không được lộ:** Cheapest Flights Within K Stops

## Bước 21. 2-D Dynamic Programming

### 56. Quy hoạch động hai chiều

`dp-2d` · 2-D Dynamic Programming · NeetCode Prerequisites

- **Ý chính:** Trạng thái cần hai con số; vẽ bảng, mũi tên phụ thuộc quyết định thứ tự điền; nén bảng còn một hàng.
- **Minh họa tương tác:** Lưới được điền từng ô, rê chuột vào ô thì thấy nó lấy từ đâu.
- **Ví dụ:** Đường đi có tổng nhỏ nhất trên lưới (Minimum Path Sum).
- **C# và lỗi hay gặp:** int[,] và int[][]. Viết bảng tay với input nhỏ trước khi code.

### 57. Dãy con chung và họ hàng

`lcs` · 2-D Dynamic Programming · NeetCode Prerequisites

- **Ý chính:** dp[i, j] cho hai tiền tố; hai ký tự khớp thì đi chéo, không khớp thì chọn một phía; phân biệt dãy con và đoạn con.
- **Minh họa tương tác:** Hai chuỗi đặt ở hai cạnh bảng, ô khớp có mũi tên chéo, truy vết ra kết quả.
- **Ví dụ:** Số ký tự ít nhất phải xóa để hai chuỗi giống nhau (Delete Operation for Two Strings).
- **C# và lỗi hay gặp:** Bảng (m+1) × (n+1) để có hàng và cột rỗng. Lệch chỉ số s[i-1] là lỗi hay gặp.
- **Không được lộ:** Longest Common Subsequence

### 58. DP theo trạng thái

`dp-state-machine` · 2-D Dynamic Programming · bổ sung

- **Ý chính:** Mỗi ngày ở một trong vài trạng thái; vẽ sơ đồ trạng thái trước, mỗi mũi tên thành một công thức.
- **Minh họa tương tác:** Sơ đồ trạng thái cầm/không cầm và bảng theo ngày chạy cùng nhau.
- **Ví dụ:** Mua bán cổ phiếu có phí giao dịch (Transaction Fee).
- **C# và lỗi hay gặp:** Giá trị khởi đầu của trạng thái chưa thể xảy ra là âm vô cực (dùng -prices[0] hoặc int.MinValue / 2).
- **Trong Unity:** Giống Animator Controller: trạng thái và chuyển tiếp.

### 59. Đường đi Euler: qua mỗi cạnh đúng một lần

`hierholzer` · Advanced Graphs · bổ sung

- **Ý chính:** Vẽ một nét; điều kiện bậc của đỉnh; đi đến kẹt rồi ghi ngược lại.
- **Minh họa tương tác:** Vẽ hình một nét, cạnh đã đi biến mất, kết quả được ghi từ cuối về đầu.
- **Ví dụ:** Vẽ phong bì bằng một nét.
- **C# và lỗi hay gặp:** Dạy vì sao ghi lúc quay ra (postorder), không viết phần chọn theo thứ tự chữ cái.
- **Không được lộ:** Reconstruct Itinerary

## Bước 22. Chốt các bài DP khó

### 60. DP trên đoạn

`interval-dp` · 2-D Dynamic Programming · bổ sung

- **Ý chính:** dp[l, r] lấy từ các đoạn ngắn hơn; duyệt theo độ dài; hỏi 'bước CUỐI CÙNG là gì' thay vì bước đầu.
- **Minh họa tương tác:** Bảng tam giác được điền theo đường chéo, mỗi ô thử mọi điểm cắt.
- **Ví dụ:** Nhân dãy ma trận với số phép tính ít nhất.
- **C# và lỗi hay gặp:** Thứ tự điền theo độ dài đoạn, O(n³).

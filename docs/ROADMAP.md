# Lộ trình NeetCode 150 (C#)

22 bước, 60 bài học, 150 bài tập (28 Easy, 101 Medium, 21 Hard). Tính như làm lại từ đầu, kể cả 11 bài đã làm.

## Cách đi

1. Đi lần lượt từ bước 1. Trong mỗi bước, học các bài học của một cụm rồi làm ngay bài tập của cụm đó.
2. Không cần làm hết Hard mới sang chủ đề khác. Bài Hard được xếp ở mục **Quay lại**, thường sau 2–3 chủ đề, khi đã đủ kiến thức. Nó cũng là lần ôn chủ đề cũ.
3. Bước có nhãn **ngày nhẹ** có thể làm xen bất cứ lúc nào thấy mệt, không cần đúng thứ tự.
4. Giới hạn thời gian tự nghĩ: Easy 20 phút, Medium 35 phút, Hard 60 phút. Hết giờ mà chưa có hướng thì xin gợi ý, đừng ngồi thêm.
5. Bài phải xem gợi ý hoặc lời giải: làm lại sau 3, 7 và 21 ngày. Bài tự giải được: chỉ cần làm lại một lần sau khoảng 1 tháng.
6. Bài đã từng làm: giải lại, không mở code cũ. Trôi chảy thì tích luôn.

Nhịp gợi ý khi chưa có deadline: mỗi buổi 1 bài học và 1–2 bài tập, hoặc 1 bài ôn và 1 bài mới. Giữ đều quan trọng hơn làm nhiều.

## Khác gì thứ tự gốc của NeetCode

- **Backtracking trước Tries**, vì Word Search II cần quay lui.
- **Topological Sort** kéo từ Advanced Graphs lên Graphs, vì Course Schedule cần.
- **Hai bài balo (knapsack)** kéo từ 2-D DP lên 1-D DP, vì Coin Change và Partition Equal Subset Sum cần.
- **17 bài học bổ sung** (đánh dấu ＋) cho những kiến thức bài tập cần mà phần Prerequisites không ghi, ví dụ stack đơn điệu, Union-Find, đệ quy.

## Khi bị kẹt, hỏi gia sư

Gửi cho Claude theo mẫu này để nhận gợi ý vừa đủ, không bị lộ lời giải:

> Bước mấy, bài gì. Mình nghĩ hướng là … Mình kẹt ở … (dán code nếu có). Gợi ý thôi, đừng giải hộ.

Làm xong cũng nên gửi code để hỏi: độ phức tạp đúng chưa, có cách nào gọn hơn, viết C# vậy đã ổn chưa.

## Tổng quan

| Chặng | Số bước | Bài học | Bài tập |
|---|---|---|---|
| 1. Nền tảng tuyến tính | 7 | 18 | 43 |
| 2. Đệ quy, cây và heap | 7 | 20 | 48 |
| 3. Đồ thị, DP và tham lam | 5 | 13 | 42 |
| 4. Nâng cao | 3 | 9 | 17 |

---

# Chặng 1: Nền tảng tuyến tính

## Bước 1. Arrays & Hashing

9 bài tập · xong bước này là 9/150

**Học**

- [ ] Big-O: đo độ tốn kém của thuật toán ＋
- [ ] Bộ đồ nghề C# để làm thuật toán ＋
- [ ] Mảng động: List\<T> hoạt động thế nào
- [ ] Dùng hash: đổi bộ nhớ lấy tốc độ
- [ ] Bên trong Dictionary

**Làm**

- [ ] [Contains Duplicate](https://neetcode.io/problems/duplicate-integer/question?list=neetcode150) · Easy
- [ ] [Valid Anagram](https://neetcode.io/problems/is-anagram/question?list=neetcode150) · Easy
- [ ] [Two Sum](https://neetcode.io/problems/two-integer-sum/question?list=neetcode150) · Easy
- [ ] [Group Anagrams](https://neetcode.io/problems/anagram-groups/question?list=neetcode150) · Medium
- [ ] [Top K Frequent Elements](https://neetcode.io/problems/top-k-elements-in-list/question?list=neetcode150) · Medium
- [ ] [Encode and Decode Strings](https://neetcode.io/problems/string-encode-and-decode/question?list=neetcode150) · Medium
- [ ] [Valid Sudoku](https://neetcode.io/problems/valid-sudoku/question?list=neetcode150) · Medium
- [ ] [Longest Consecutive Sequence](https://neetcode.io/problems/longest-consecutive-sequence/question?list=neetcode150) · Medium

**Học**

- [ ] Mảng cộng dồn (prefix sum)

**Làm**

- [ ] [Product of Array Except Self](https://neetcode.io/problems/products-of-array-discluding-self/question?list=neetcode150) · Medium

## Bước 2. Two Pointers

4 bài tập · xong bước này là 13/150

**Học**

- [ ] Hai con trỏ

**Làm**

- [ ] [Valid Palindrome](https://neetcode.io/problems/is-palindrome/question?list=neetcode150) · Easy
- [ ] [Two Sum II Input Array Is Sorted](https://neetcode.io/problems/two-integer-sum-ii/question?list=neetcode150) · Medium
- [ ] [3Sum](https://neetcode.io/problems/three-integer-sum/question?list=neetcode150) · Medium
- [ ] [Container With Most Water](https://neetcode.io/problems/max-water-container/question?list=neetcode150) · Medium

## Bước 3. Stack

5 bài tập · xong bước này là 18/150

**Học**

- [ ] Stack: vào sau ra trước

**Làm**

- [ ] [Valid Parentheses](https://neetcode.io/problems/validate-parentheses/question?list=neetcode150) · Easy
- [ ] [Min Stack](https://neetcode.io/problems/minimum-stack/question?list=neetcode150) · Medium
- [ ] [Evaluate Reverse Polish Notation](https://neetcode.io/problems/evaluate-reverse-polish-notation/question?list=neetcode150) · Medium

**Học**

- [ ] Stack đơn điệu ＋

**Làm**

- [ ] [Daily Temperatures](https://neetcode.io/problems/daily-temperatures/question?list=neetcode150) · Medium
- [ ] [Car Fleet](https://neetcode.io/problems/car-fleet/question?list=neetcode150) · Medium

## Bước 4. Sliding Window

5 bài tập · xong bước này là 23/150

**Học**

- [ ] Cửa sổ trượt độ dài cố định

**Làm**

- [ ] [Best Time to Buy and Sell Stock](https://neetcode.io/problems/buy-and-sell-crypto/question?list=neetcode150) · Easy
- [ ] [Permutation in String](https://neetcode.io/problems/permutation-string/question?list=neetcode150) · Medium

**Học**

- [ ] Cửa sổ trượt co giãn

**Làm**

- [ ] [Longest Substring Without Repeating Characters](https://neetcode.io/problems/longest-substring-without-duplicates/question?list=neetcode150) · Medium
- [ ] [Longest Repeating Character Replacement](https://neetcode.io/problems/longest-repeating-substring-with-replacement/question?list=neetcode150) · Medium

**Quay lại (Hard)**

- [ ] [Trapping Rain Water](https://neetcode.io/problems/trapping-rain-water/question?list=neetcode150) · Hard
  Đã có cả hai con trỏ, prefix và stack đơn điệu: thử được 3 cách.

## Bước 5. Ma trận (ngày nhẹ)

3 bài tập · xong bước này là 26/150

**Học**

- [ ] Ma trận: tọa độ, lớp và biến đổi tại chỗ ＋

**Làm**

- [ ] [Set Matrix Zeroes](https://neetcode.io/problems/set-zeroes-in-matrix/question?list=neetcode150) · Medium
- [ ] [Rotate Image](https://neetcode.io/problems/rotate-matrix/question?list=neetcode150) · Medium
- [ ] [Spiral Matrix](https://neetcode.io/problems/spiral-matrix/question?list=neetcode150) · Medium

## Bước 6. Binary Search

7 bài tập · xong bước này là 33/150

**Học**

- [ ] Tìm nhị phân trên mảng

**Làm**

- [ ] [Binary Search](https://neetcode.io/problems/binary-search/question?list=neetcode150) · Easy
- [ ] [Search a 2D Matrix](https://neetcode.io/problems/search-2d-matrix/question?list=neetcode150) · Medium
- [ ] [Time Based Key Value Store](https://neetcode.io/problems/time-based-key-value-store/question?list=neetcode150) · Medium

**Học**

- [ ] Tìm nhị phân trên đáp án

**Làm**

- [ ] [Koko Eating Bananas](https://neetcode.io/problems/eating-bananas/question?list=neetcode150) · Medium

**Học**

- [ ] Mảng sắp xếp bị xoay ＋

**Làm**

- [ ] [Find Minimum in Rotated Sorted Array](https://neetcode.io/problems/find-minimum-in-rotated-sorted-array/question?list=neetcode150) · Medium
- [ ] [Search in Rotated Sorted Array](https://neetcode.io/problems/find-target-in-rotated-sorted-array/question?list=neetcode150) · Medium

**Quay lại (Hard)**

- [ ] [Largest Rectangle in Histogram](https://neetcode.io/problems/largest-rectangle-in-histogram/question?list=neetcode150) · Hard
  Ôn lại stack đơn điệu ở mức khó.

## Bước 7. Linked List

10 bài tập · xong bước này là 43/150

**Học**

- [ ] Danh sách liên kết đơn

**Làm**

- [ ] [Reverse Linked List](https://neetcode.io/problems/reverse-a-linked-list/question?list=neetcode150) · Easy
- [ ] [Merge Two Sorted Lists](https://neetcode.io/problems/merge-two-sorted-linked-lists/question?list=neetcode150) · Easy
- [ ] [Add Two Numbers](https://neetcode.io/problems/add-two-numbers/question?list=neetcode150) · Medium
- [ ] [Copy List With Random Pointer](https://neetcode.io/problems/copy-linked-list-with-random-pointer/question?list=neetcode150) · Medium

**Học**

- [ ] Con trỏ nhanh và chậm

**Làm**

- [ ] [Linked List Cycle](https://neetcode.io/problems/linked-list-cycle-detection/question?list=neetcode150) · Easy
- [ ] [Remove Nth Node From End of List](https://neetcode.io/problems/remove-node-from-end-of-linked-list/question?list=neetcode150) · Medium
- [ ] [Reorder List](https://neetcode.io/problems/reorder-linked-list/question?list=neetcode150) · Medium
- [ ] [Find the Duplicate Number](https://neetcode.io/problems/find-duplicate-integer/question?list=neetcode150) · Medium

**Học**

- [ ] Danh sách liên kết đôi

**Làm**

- [ ] [LRU Cache](https://neetcode.io/problems/lru-cache/question?list=neetcode150) · Medium

**Quay lại (Hard)**

- [ ] [Minimum Window Substring](https://neetcode.io/problems/minimum-window-with-characters/question?list=neetcode150) · Hard
  Ôn lại cửa sổ co giãn ở mức khó.

---

# Chặng 2: Đệ quy, cây và heap

## Bước 8. Phép toán bit (ngày nhẹ)

7 bài tập · xong bước này là 50/150

**Học**

- [ ] Phép toán bit

**Làm**

- [ ] [Single Number](https://neetcode.io/problems/single-number/question?list=neetcode150) · Easy
- [ ] [Number of 1 Bits](https://neetcode.io/problems/number-of-one-bits/question?list=neetcode150) · Easy
- [ ] [Counting Bits](https://neetcode.io/problems/counting-bits/question?list=neetcode150) · Easy
- [ ] [Reverse Bits](https://neetcode.io/problems/reverse-bits/question?list=neetcode150) · Easy
- [ ] [Missing Number](https://neetcode.io/problems/missing-number/question?list=neetcode150) · Easy
- [ ] [Sum of Two Integers](https://neetcode.io/problems/sum-of-two-integers/question?list=neetcode150) · Medium
- [ ] [Reverse Integer](https://neetcode.io/problems/reverse-integer/question?list=neetcode150) · Medium

## Bước 9. Trees 1: đệ quy và DFS

8 bài tập · xong bước này là 58/150

**Học**

- [ ] Đệ quy và call stack ＋
- [ ] Cây nhị phân: từ vựng và cách biểu diễn ＋
- [ ] DFS trên cây: trước, giữa, sau

**Làm**

- [ ] [Invert Binary Tree](https://neetcode.io/problems/invert-a-binary-tree/question?list=neetcode150) · Easy
- [ ] [Maximum Depth of Binary Tree](https://neetcode.io/problems/depth-of-binary-tree/question?list=neetcode150) · Easy
- [ ] [Same Tree](https://neetcode.io/problems/same-binary-tree/question?list=neetcode150) · Easy
- [ ] [Subtree of Another Tree](https://neetcode.io/problems/subtree-of-a-binary-tree/question?list=neetcode150) · Easy
- [ ] [Balanced Binary Tree](https://neetcode.io/problems/balanced-binary-tree/question?list=neetcode150) · Easy
- [ ] [Diameter of Binary Tree](https://neetcode.io/problems/binary-tree-diameter/question?list=neetcode150) · Easy
- [ ] [Count Good Nodes in Binary Tree](https://neetcode.io/problems/count-good-nodes-in-binary-tree/question?list=neetcode150) · Medium

**Quay lại (Hard)**

- [ ] Hàng đợi hai đầu đơn điệu ＋
- [ ] [Sliding Window Maximum](https://neetcode.io/problems/sliding-window-maximum/question?list=neetcode150) · Hard
  Cần hàng đợi đơn điệu, học ngay trước khi làm.

## Bước 10. Trees 2: BFS và cây tìm kiếm

7 bài tập · xong bước này là 65/150

**Học**

- [ ] BFS: duyệt theo tầng

**Làm**

- [ ] [Binary Tree Level Order Traversal](https://neetcode.io/problems/level-order-traversal-of-binary-tree/question?list=neetcode150) · Medium
- [ ] [Binary Tree Right Side View](https://neetcode.io/problems/binary-tree-right-side-view/question?list=neetcode150) · Medium

**Học**

- [ ] Cây tìm kiếm nhị phân: tìm, chèn, xóa
- [ ] DFS không đệ quy

**Làm**

- [ ] [Lowest Common Ancestor of a Binary Search Tree](https://neetcode.io/problems/lowest-common-ancestor-in-binary-search-tree/question?list=neetcode150) · Medium
- [ ] [Validate Binary Search Tree](https://neetcode.io/problems/valid-binary-search-tree/question?list=neetcode150) · Medium
- [ ] [Kth Smallest Element in a BST](https://neetcode.io/problems/kth-smallest-integer-in-bst/question?list=neetcode150) · Medium
- [ ] [Construct Binary Tree from Preorder and Inorder Traversal](https://neetcode.io/problems/binary-tree-from-preorder-and-inorder-traversal/question?list=neetcode150) · Medium

**Học**

- [ ] Tập hợp và từ điển có thứ tự

**Quay lại (Hard)**

- [ ] [Reverse Nodes in K Group](https://neetcode.io/problems/reverse-nodes-in-k-group/question?list=neetcode150) · Hard
  Ôn lại đảo danh sách; giờ còn làm được bằng đệ quy.

## Bước 11. Heap / Priority Queue

7 bài tập · xong bước này là 72/150

**Học**

- [ ] Heap là gì
- [ ] Thêm và lấy khỏi heap

**Làm**

- [ ] [Kth Largest Element in a Stream](https://neetcode.io/problems/kth-largest-integer-in-a-stream/question?list=neetcode150) · Easy
- [ ] [Last Stone Weight](https://neetcode.io/problems/last-stone-weight/question?list=neetcode150) · Easy
- [ ] [K Closest Points to Origin](https://neetcode.io/problems/k-closest-points-to-origin/question?list=neetcode150) · Medium

**Học**

- [ ] Dựng heap trong O(n) và heap sort
- [ ] Sắp xếp: merge sort, quick sort và quickselect ＋

**Làm**

- [ ] [Kth Largest Element in an Array](https://neetcode.io/problems/kth-largest-element-in-an-array/question?list=neetcode150) · Medium
- [ ] [Task Scheduler](https://neetcode.io/problems/task-scheduling/question?list=neetcode150) · Medium
- [ ] [Design Twitter](https://neetcode.io/problems/design-twitter-feed/question?list=neetcode150) · Medium

**Quay lại (Hard)**

- [ ] [Merge K Sorted Lists](https://neetcode.io/problems/merge-k-sorted-linked-lists/question?list=neetcode150) · Hard
  Bài của Linked List nhưng có heap mới gọn.

## Bước 12. Số học (ngày nhẹ)

5 bài tập · xong bước này là 77/150

**Học**

- [ ] Số học cho thuật toán ＋

**Làm**

- [ ] [Plus One](https://neetcode.io/problems/plus-one/question?list=neetcode150) · Easy
- [ ] [Happy Number](https://neetcode.io/problems/non-cyclical-number/question?list=neetcode150) · Easy
- [ ] [Pow(x, n)](https://neetcode.io/problems/pow-x-n/question?list=neetcode150) · Medium
- [ ] [Multiply Strings](https://neetcode.io/problems/multiply-strings/question?list=neetcode150) · Medium
- [ ] [Detect Squares](https://neetcode.io/problems/count-squares/question?list=neetcode150) · Medium

## Bước 13. Backtracking

10 bài tập · xong bước này là 87/150

**Học**

- [ ] Quay lui: thử, đi tiếp, trả lại
- [ ] Cây quyết định: lấy hay không lấy

**Làm**

- [ ] [Subsets](https://neetcode.io/problems/subsets/question?list=neetcode150) · Medium
- [ ] [Subsets II](https://neetcode.io/problems/subsets-ii/question?list=neetcode150) · Medium

**Học**

- [ ] Tổ hợp và cắt nhánh

**Làm**

- [ ] [Combination Sum](https://neetcode.io/problems/combination-target-sum/question?list=neetcode150) · Medium
- [ ] [Combination Sum II](https://neetcode.io/problems/combination-target-sum-ii/question?list=neetcode150) · Medium
- [ ] [Letter Combinations of a Phone Number](https://neetcode.io/problems/combinations-of-a-phone-number/question?list=neetcode150) · Medium
- [ ] [Generate Parentheses](https://neetcode.io/problems/generate-parentheses/question?list=neetcode150) · Medium
- [ ] [Palindrome Partitioning](https://neetcode.io/problems/palindrome-partitioning/question?list=neetcode150) · Medium

**Học**

- [ ] Hoán vị và đánh dấu đã dùng

**Làm**

- [ ] [Permutations](https://neetcode.io/problems/permutations/question?list=neetcode150) · Medium
- [ ] [Word Search](https://neetcode.io/problems/search-for-word/question?list=neetcode150) · Medium

**Quay lại (Hard)**

- [ ] [Binary Tree Maximum Path Sum](https://neetcode.io/problems/binary-tree-maximum-path-sum/question?list=neetcode150) · Hard
  Ôn lại DFS trả giá trị từ dưới lên.

## Bước 14. Tries

4 bài tập · xong bước này là 91/150

**Học**

- [ ] Trie: cây tiền tố

**Làm**

- [ ] [Implement Trie Prefix Tree](https://neetcode.io/problems/implement-prefix-tree/question?list=neetcode150) · Medium
- [ ] [Design Add and Search Words Data Structure](https://neetcode.io/problems/design-word-search-data-structure/question?list=neetcode150) · Medium

**Quay lại (Hard)**

- [ ] Hai heap giữ hai nửa
- [ ] [Find Median From Data Stream](https://neetcode.io/problems/find-median-in-a-data-stream/question?list=neetcode150) · Hard
  Ôn lại heap với kỹ thuật hai heap.
- [ ] [Serialize and Deserialize Binary Tree](https://neetcode.io/problems/serialize-and-deserialize-binary-tree/question?list=neetcode150) · Hard
  Ôn lại DFS/BFS trên cây.

---

# Chặng 3: Đồ thị, DP và tham lam

## Bước 15. Graphs 1: duyệt đồ thị và lưới

8 bài tập · xong bước này là 99/150

**Học**

- [ ] Đồ thị: đỉnh, cạnh và cách nhìn ra đồ thị
- [ ] Danh sách kề, DFS và BFS trên đồ thị

**Làm**

- [ ] [Clone Graph](https://neetcode.io/problems/clone-graph/question?list=neetcode150) · Medium

**Học**

- [ ] DFS trên lưới

**Làm**

- [ ] [Number of Islands](https://neetcode.io/problems/count-number-of-islands/question?list=neetcode150) · Medium
- [ ] [Max Area of Island](https://neetcode.io/problems/max-area-of-island/question?list=neetcode150) · Medium
- [ ] [Surrounded Regions](https://neetcode.io/problems/surrounded-regions/question?list=neetcode150) · Medium
- [ ] [Pacific Atlantic Water Flow](https://neetcode.io/problems/pacific-atlantic-water-flow/question?list=neetcode150) · Medium

**Học**

- [ ] BFS trên lưới và BFS nhiều nguồn

**Làm**

- [ ] [Rotting Oranges](https://neetcode.io/problems/rotting-fruit/question?list=neetcode150) · Medium
- [ ] [Walls and Gates](https://neetcode.io/problems/islands-and-treasure/question?list=neetcode150) · Medium

**Quay lại (Hard)**

- [ ] [Word Search II](https://neetcode.io/problems/search-for-word-ii/question?list=neetcode150) · Hard
  Cần đủ ba thứ: trie, quay lui và DFS trên lưới.

## Bước 16. Graphs 2: thứ tự và nhóm

6 bài tập · xong bước này là 105/150

**Học**

- [ ] Sắp xếp topo

**Làm**

- [ ] [Course Schedule](https://neetcode.io/problems/course-schedule/question?list=neetcode150) · Medium
- [ ] [Course Schedule II](https://neetcode.io/problems/course-schedule-ii/question?list=neetcode150) · Medium

**Học**

- [ ] Union-Find: gộp nhóm ＋

**Làm**

- [ ] [Number of Connected Components in an Undirected Graph](https://neetcode.io/problems/count-connected-components/question?list=neetcode150) · Medium
- [ ] [Graph Valid Tree](https://neetcode.io/problems/valid-tree/question?list=neetcode150) · Medium
- [ ] [Redundant Connection](https://neetcode.io/problems/redundant-connection/question?list=neetcode150) · Medium

**Quay lại (Hard)**

- [ ] [N Queens](https://neetcode.io/problems/n-queens/question?list=neetcode150) · Hard
  Ôn lại quay lui, kèm đường chéo r - c và r + c.

## Bước 17. 1-D Dynamic Programming

13 bài tập · xong bước này là 118/150

**Học**

- [ ] Quy hoạch động một chiều

**Làm**

- [ ] [Climbing Stairs](https://neetcode.io/problems/climbing-stairs/question?list=neetcode150) · Easy
- [ ] [Min Cost Climbing Stairs](https://neetcode.io/problems/min-cost-climbing-stairs/question?list=neetcode150) · Easy
- [ ] [House Robber](https://neetcode.io/problems/house-robber/question?list=neetcode150) · Medium
- [ ] [House Robber II](https://neetcode.io/problems/house-robber-ii/question?list=neetcode150) · Medium
- [ ] [Decode Ways](https://neetcode.io/problems/decode-ways/question?list=neetcode150) · Medium
- [ ] [Word Break](https://neetcode.io/problems/word-break/question?list=neetcode150) · Medium
- [ ] [Maximum Product Subarray](https://neetcode.io/problems/maximum-product-subarray/question?list=neetcode150) · Medium
- [ ] [Longest Increasing Subsequence](https://neetcode.io/problems/longest-increasing-subsequence/question?list=neetcode150) · Medium

**Học**

- [ ] Chuỗi đối xứng: nở từ tâm

**Làm**

- [ ] [Palindromic Substrings](https://neetcode.io/problems/palindromic-substrings/question?list=neetcode150) · Medium
- [ ] [Longest Palindromic Substring](https://neetcode.io/problems/longest-palindromic-substring/question?list=neetcode150) · Medium

**Học**

- [ ] Balo không giới hạn

**Làm**

- [ ] [Coin Change](https://neetcode.io/problems/coin-change/question?list=neetcode150) · Medium

**Học**

- [ ] Balo 0/1

**Làm**

- [ ] [Partition Equal Subset Sum](https://neetcode.io/problems/partition-equal-subset-sum/question?list=neetcode150) · Medium

**Quay lại (Hard)**

- [ ] [Word Ladder](https://neetcode.io/problems/word-ladder/question?list=neetcode150) · Hard
  Ôn lại BFS trên một đồ thị ẩn.

## Bước 18. Intervals

6 bài tập · xong bước này là 124/150

**Học**

- [ ] Làm việc với đoạn thời gian ＋

**Làm**

- [ ] [Meeting Rooms](https://neetcode.io/problems/meeting-schedule/question?list=neetcode150) · Easy
- [ ] [Merge Intervals](https://neetcode.io/problems/merge-intervals/question?list=neetcode150) · Medium
- [ ] [Insert Interval](https://neetcode.io/problems/insert-new-interval/question?list=neetcode150) · Medium
- [ ] [Non Overlapping Intervals](https://neetcode.io/problems/non-overlapping-intervals/question?list=neetcode150) · Medium
- [ ] [Meeting Rooms II](https://neetcode.io/problems/meeting-schedule-ii/question?list=neetcode150) · Medium

**Quay lại (Hard)**

- [ ] [Median of Two Sorted Arrays](https://neetcode.io/problems/median-of-two-sorted-arrays/question?list=neetcode150) · Hard
  Bài tìm nhị phân khó nhất, để đủ xa rồi quay lại.

## Bước 19. Greedy

9 bài tập · xong bước này là 133/150

**Học**

- [ ] Thuật toán Kadane

**Làm**

- [ ] [Maximum Subarray](https://neetcode.io/problems/maximum-subarray/question?list=neetcode150) · Medium

**Học**

- [ ] Tư duy tham lam và cách kiểm chứng ＋

**Làm**

- [ ] [Jump Game](https://neetcode.io/problems/jump-game/question?list=neetcode150) · Medium
- [ ] [Jump Game II](https://neetcode.io/problems/jump-game-ii/question?list=neetcode150) · Medium
- [ ] [Gas Station](https://neetcode.io/problems/gas-station/question?list=neetcode150) · Medium
- [ ] [Hand of Straights](https://neetcode.io/problems/hand-of-straights/question?list=neetcode150) · Medium
- [ ] [Merge Triplets to Form Target Triplet](https://neetcode.io/problems/merge-triplets-to-form-target/question?list=neetcode150) · Medium
- [ ] [Partition Labels](https://neetcode.io/problems/partition-labels/question?list=neetcode150) · Medium
- [ ] [Valid Parenthesis String](https://neetcode.io/problems/valid-parenthesis-string/question?list=neetcode150) · Medium

**Quay lại (Hard)**

- [ ] [Minimum Interval to Include Each Query](https://neetcode.io/problems/minimum-interval-including-query/question?list=neetcode150) · Hard
  Ghép đoạn thời gian với heap.

---

# Chặng 4: Nâng cao

## Bước 20. Advanced Graphs

4 bài tập · xong bước này là 137/150

**Học**

- [ ] Dijkstra: đường ngắn nhất có trọng số

**Làm**

- [ ] [Network Delay Time](https://neetcode.io/problems/network-delay-time/question?list=neetcode150) · Medium

**Học**

- [ ] Prim: cây khung nhỏ nhất, mọc từ một đỉnh
- [ ] Kruskal: cây khung nhỏ nhất bằng cách xếp cạnh

**Làm**

- [ ] [Min Cost to Connect All Points](https://neetcode.io/problems/min-cost-to-connect-points/question?list=neetcode150) · Medium

**Học**

- [ ] Bellman-Ford: nới cạnh theo vòng ＋

**Làm**

- [ ] [Cheapest Flights Within K Stops](https://neetcode.io/problems/cheapest-flight-path/question?list=neetcode150) · Medium

**Quay lại (Hard)**

- [ ] [Swim in Rising Water](https://neetcode.io/problems/swim-in-rising-water/question?list=neetcode150) · Hard
  Vận dụng Dijkstra trên lưới.

## Bước 21. 2-D Dynamic Programming

9 bài tập · xong bước này là 146/150

**Học**

- [ ] Quy hoạch động hai chiều

**Làm**

- [ ] [Unique Paths](https://neetcode.io/problems/count-paths/question?list=neetcode150) · Medium
- [ ] [Coin Change II](https://neetcode.io/problems/coin-change-ii/question?list=neetcode150) · Medium
- [ ] [Target Sum](https://neetcode.io/problems/target-sum/question?list=neetcode150) · Medium

**Học**

- [ ] Dãy con chung và họ hàng

**Làm**

- [ ] [Longest Common Subsequence](https://neetcode.io/problems/longest-common-subsequence/question?list=neetcode150) · Medium
- [ ] [Edit Distance](https://neetcode.io/problems/edit-distance/question?list=neetcode150) · Medium
- [ ] [Interleaving String](https://neetcode.io/problems/interleaving-string/question?list=neetcode150) · Medium

**Học**

- [ ] DP theo trạng thái ＋

**Làm**

- [ ] [Best Time to Buy and Sell Stock with Cooldown](https://neetcode.io/problems/buy-and-sell-crypto-with-cooldown/question?list=neetcode150) · Medium

**Quay lại (Hard)**

- [ ] [Alien Dictionary](https://neetcode.io/problems/foreign-dictionary/question?list=neetcode150) · Hard
  Ôn lại sắp xếp topo.
- [ ] Đường đi Euler: qua mỗi cạnh đúng một lần ＋
- [ ] [Reconstruct Itinerary](https://neetcode.io/problems/reconstruct-flight-path/question?list=neetcode150) · Hard
  Cần đường đi Euler, học ngay trước khi làm.

## Bước 22. Chốt các bài DP khó

4 bài tập · xong bước này là 150/150

**Quay lại (Hard)**

- [ ] [Longest Increasing Path in a Matrix](https://neetcode.io/problems/longest-increasing-path-in-matrix/question?list=neetcode150) · Hard
  DFS trên lưới có ghi nhớ, dễ nhất trong bốn bài.
- [ ] [Distinct Subsequences](https://neetcode.io/problems/count-subsequences/question?list=neetcode150) · Hard
  Cùng họ với dãy con chung.
- [ ] DP trên đoạn ＋
- [ ] [Burst Balloons](https://neetcode.io/problems/burst-balloons/question?list=neetcode150) · Hard
  Cần DP trên đoạn, học ngay trước khi làm.
- [ ] [Regular Expression Matching](https://neetcode.io/problems/regular-expression-matching/question?list=neetcode150) · Hard
  Để cuối cùng vì nhiều trường hợp nhất.

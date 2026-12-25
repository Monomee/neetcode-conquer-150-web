using Lessons;

namespace Tests;

public class MonotonicStackTests
{
    private static int[] RandomNums(Random random) =>
        Enumerable.Range(0, random.Next(10)).Select(_ => random.Next(6)).ToArray();

    [Fact]
    public void Lon_hon_ke_tiep_khop_cach_do_tung_so()
    {
        var random = new Random(1);
        for (int round = 0; round < 500; round++)
        {
            int[] nums = Enumerable.Range(0, 12).OrderBy(_ => random.Next()).Take(random.Next(1, 9)).ToArray();
            int[] asked = nums.OrderBy(_ => random.Next()).Take(3).ToArray();
            int[] expected = asked
                .Select(x => nums.SkipWhile(y => y != x).Where(y => y > x).DefaultIfEmpty(-1).First())
                .ToArray();
            Assert.Equal(expected, MonotonicStack.NextGreater(asked, nums));
        }
    }

    [Fact]
    public void So_trung_thi_phai_luu_vi_tri()
    {
        Assert.Equal(2, MonotonicStackMistakes.ByValue([1, 2, 1])[1]); // số 1 thứ hai không hề có đáp án
        Assert.Equal([2, -1, -1], MonotonicStackMistakes.ByIndex([1, 2, 1]));
    }

    [Fact]
    public void Dung_if_thi_bo_sot()
    {
        Assert.False(MonotonicStackMistakes.OnlyOnce([2, 1, 3]).ContainsKey(2));
        Assert.Equal(3, MonotonicStackMistakes.UntilBlocked([2, 1, 3])[2]);
    }

    // Kiểm chứng bảng chọn trong bài: mỗi dòng gồm phía cần tìm, phép so, và khi nào đẩy đỉnh ra.
    [Fact]
    public void Bang_chon_tang_giam()
    {
        var random = new Random(1);
        for (int round = 0; round < 500; round++)
        {
            int[] nums = RandomNums(random);
            // kế bên phải: người mới đẩy ra và chính là đáp án
            Assert.Equal(Right(nums, (y, x) => y > x), OnPop(nums, (top, x) => top < x));
            Assert.Equal(Right(nums, (y, x) => y < x), OnPop(nums, (top, x) => top > x));
            Assert.Equal(Right(nums, (y, x) => y >= x), OnPop(nums, (top, x) => top <= x));
            // kế bên trái: đẩy hết kẻ vô dụng, đỉnh còn lại là đáp án
            Assert.Equal(Left(nums, (y, x) => y > x), OnPush(nums, (top, x) => top <= x));
            Assert.Equal(Left(nums, (y, x) => y < x), OnPush(nums, (top, x) => top >= x));
        }
    }

    private static int[] Right(int[] nums, Func<int, int, bool> wanted) =>
        nums.Select((x, i) => nums.Skip(i + 1).Where(y => wanted(y, x)).DefaultIfEmpty(-1).First()).ToArray();

    private static int[] Left(int[] nums, Func<int, int, bool> wanted) =>
        nums.Select((x, i) => nums.Take(i).Reverse().Where(y => wanted(y, x)).DefaultIfEmpty(-1).First()).ToArray();

    private static int[] OnPop(int[] nums, Func<int, int, bool> pop)
    {
        var answer = Enumerable.Repeat(-1, nums.Length).ToArray();
        var stack = new Stack<int>();
        for (int i = 0; i < nums.Length; i++)
        {
            while (stack.Count > 0 && pop(nums[stack.Peek()], nums[i])) answer[stack.Pop()] = nums[i];
            stack.Push(i);
        }
        return answer;
    }

    private static int[] OnPush(int[] nums, Func<int, int, bool> pop)
    {
        var answer = Enumerable.Repeat(-1, nums.Length).ToArray();
        var stack = new Stack<int>();
        for (int i = 0; i < nums.Length; i++)
        {
            while (stack.Count > 0 && pop(nums[stack.Peek()], nums[i])) stack.Pop();
            if (stack.Count > 0) answer[i] = nums[stack.Peek()];
            stack.Push(i);
        }
        return answer;
    }
}

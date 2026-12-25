#nullable disable
using Lessons;

namespace Tests;

public class MonotonicDequeTests
{
    [Fact]
    public void Doan_dai_nhat_khop_cach_thu_moi_doan()
    {
        var random = new Random(1);
        for (int round = 0; round < 1000; round++)
        {
            int[] nums = Enumerable.Range(0, random.Next(10)).Select(_ => random.Next(10)).ToArray();
            int limit = random.Next(8), expected = 0;
            for (int l = 0; l < nums.Length; l++)
                for (int r = l; r < nums.Length; r++)
                    if (nums[l..(r + 1)].Max() - nums[l..(r + 1)].Min() <= limit)
                        expected = Math.Max(expected, r - l + 1);
            Assert.Equal(expected, MonotonicDeque.LongestWithin(nums, limit));
        }
    }

    [Fact]
    public void Luu_gia_tri_thi_nham_so_trung()
    {
        // cửa sổ rời số 5 ở vị trí 0, nhưng ứng viên trong deque là số 5 ở vị trí 1
        Assert.True(MonotonicDequeMistakes.ExpiredWrong([5, 5, 1], new([5]), 0));
        Assert.False(MonotonicDequeMistakes.Expired(new([1]), 0));
    }
}

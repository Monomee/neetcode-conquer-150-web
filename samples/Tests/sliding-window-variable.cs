using Lessons;

namespace Tests;

public class SlidingWindowVariableTests
{
    private static int TryAll(int target, int[] nums)
    {
        int best = int.MaxValue;
        for (int l = 0; l < nums.Length; l++)
            for (int r = l; r < nums.Length; r++)
                if (nums[l..(r + 1)].Sum() >= target)
                    best = Math.Min(best, r - l + 1);
        return best == int.MaxValue ? 0 : best;
    }

    [Fact]
    public void Doan_ngan_nhat_ngau_nhien()
    {
        var random = new Random(1);
        for (int round = 0; round < 1000; round++)
        {
            int[] nums = Enumerable.Range(0, random.Next(10)).Select(_ => random.Next(8)).ToArray();
            int target = random.Next(1, 25);
            int expected = TryAll(target, nums);
            Assert.Equal(expected, SlidingWindowVariable.MinLength(target, nums));
            Assert.Equal(expected, SlidingWindowVariableMistakes.ShrinkFully(target, nums));
            Assert.Equal(expected, SlidingWindowVariableMistakes.RecordFirst(target, nums));
        }
    }

    [Fact]
    public void Cac_loi_hay_gap()
    {
        Assert.Equal(4, SlidingWindowVariableMistakes.ShrinkOnceWrong(5, [1, 1, 1, 5]));
        Assert.Equal(1, SlidingWindowVariableMistakes.ShrinkFully(5, [1, 1, 1, 5]));

        Assert.Equal(1, SlidingWindowVariableMistakes.RecordLateWrong(5, [2, 3]));
        Assert.Equal(2, SlidingWindowVariableMistakes.RecordFirst(5, [2, 3]));
    }

    [Fact]
    public void So_am_lam_ky_thuat_nay_hong()
    {
        int[] nums = [3, -5, 4, 1];
        Assert.Equal(0, SlidingWindowVariable.MinLength(5, nums));
        Assert.Equal(2, TryAll(5, nums)); // đoạn 4, 1
    }
}

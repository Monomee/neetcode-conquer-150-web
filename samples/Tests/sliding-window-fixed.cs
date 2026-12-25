using Lessons;

namespace Tests;

public class SlidingWindowFixedTests
{
    private static int BestSum(int[] nums, int k) =>
        Enumerable.Range(0, nums.Length - k + 1).Max(l => nums.Skip(l).Take(k).Sum());

    [Fact]
    public void Trung_binh_lon_nhat_ngau_nhien()
    {
        var random = new Random(1);
        for (int round = 0; round < 500; round++)
        {
            int[] nums = Enumerable.Range(0, random.Next(1, 10)).Select(_ => random.Next(-9, 10)).ToArray();
            int k = random.Next(1, nums.Length + 1);
            int best = BestSum(nums, k);
            Assert.Equal((double)best / k, SlidingWindowFixed.MaxAverage(nums, k));
            Assert.Equal(best, SlidingWindowFixedMistakes.OffByOne(nums, k));
            Assert.Equal(best, SlidingWindowFixedMistakes.TooEarly(nums, k));
        }
    }

    [Fact]
    public void Cac_loi_hay_gap()
    {
        Assert.Throws<IndexOutOfRangeException>(() => SlidingWindowFixedMistakes.OffByOneWrong([1, 2, 3, 4], 3));

        // 9, -5, 1 với k = 2: chưa đủ hai số đã ghi 9
        Assert.Equal(9, SlidingWindowFixedMistakes.TooEarlyWrong([9, -5, 1], 2));
        Assert.Equal(4, SlidingWindowFixedMistakes.TooEarly([9, -5, 1], 2));

        Assert.Equal(0, SlidingWindowFixedMistakes.StartAtZeroWrong([-4, -5], 2));
        Assert.Equal(-2, SlidingWindowFixedMistakes.StartLow([-4, -5], 2));
        Assert.Equal(3, SlidingWindowFixedMistakes.StartAtZeroWrong([7], 2));
        Assert.Equal(3.5, SlidingWindowFixedMistakes.StartLow([7], 2));
    }
}

using Lessons;

namespace Tests;

public class KnapsackUnboundedTests
{
    private static int SlowRod(int[] prices, int n) =>
        n == 0 ? 0 : Enumerable.Range(1, Math.Min(n, prices.Length)).Max(length => prices[length - 1] + SlowRod(prices, n - length));

    private static int SlowSquares(int n) =>
        n == 0 ? 0 : 1 + Enumerable.Range(1, n).Where(root => root * root <= n).Min(root => SlowSquares(n - root * root));

    [Fact]
    public void Khop_cach_thu_het()
    {
        var random = new Random(1);
        for (int round = 0; round < 200; round++)
        {
            int[] prices = [.. Enumerable.Range(0, random.Next(1, 5)).Select(_ => random.Next(1, 10))];
            int n = random.Next(0, 9);
            Assert.Equal(SlowRod(prices, n), KnapsackUnbounded.CutRod(prices, n));
        }
        for (int n = 0; n <= 20; n++) Assert.Equal(SlowSquares(n), KnapsackUnbounded.PerfectSquares(n));
    }

    [Fact]
    public void Cong_vao_so_lon_nhat_thi_tran()
    {
        Assert.True(KnapsackUnboundedMistakes.InfiniteWrong([2], 3) < 0);
        Assert.Equal(4, KnapsackUnboundedMistakes.InfiniteRight([2], 3)); // lớn hơn n: không ghép được
        Assert.Equal(2, KnapsackUnboundedMistakes.InfiniteRight([1, 3, 5], 6));
    }
}

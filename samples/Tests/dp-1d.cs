using Lessons;

namespace Tests;

public class Dp1DTests
{
    private static int Slow(int n) => n < 2 ? n : Slow(n - 1) + Slow(n - 2);
    private static int SlowTribonacci(int n) => n == 0 ? 0 : n < 3 ? 1 : SlowTribonacci(n - 1) + SlowTribonacci(n - 2) + SlowTribonacci(n - 3);

    // thử mọi cách tách, `whole` là được để nguyên
    private static int SlowBreak(int n, bool whole = false) =>
        Enumerable.Range(1, n - 1).Select(j => j * SlowBreak(n - j, true)).Append(whole ? n : 0).Max();

    [Fact]
    public void Khop_ban_de_quy_thuong()
    {
        for (int n = 0; n <= 20; n++)
        {
            Assert.Equal(Slow(n), Dp1D.FibMemo(n));
            Assert.Equal(Slow(n), Dp1D.FibTable(n));
            Assert.Equal(SlowTribonacci(n), Dp1D.Tribonacci(n));
        }
        for (int n = 2; n <= 16; n++) Assert.Equal(SlowBreak(n), Dp1D.IntegerBreak(n));
    }

    [Fact]
    public void Doan_tang_dai_nhat()
    {
        Assert.Equal(3, Dp1D.LongestRun([5, 1, 3, 8, 2, 4]));
        Assert.Equal(0, Dp1D.LongestRun([]));
        Assert.Equal(1, Dp1D.LongestRun([3, 2, 1]));
    }

    [Fact]
    public void Cac_loi_hay_gap()
    {
        Assert.Throws<IndexOutOfRangeException>(() => Dp1DMistakes.SizeWrong(5));
        Assert.Equal(5, Dp1DMistakes.SizeRight(5));
        Assert.Equal(21, Dp1DMistakes.UnsetRight(20));
        Assert.True(Dp1DMistakes.UnsetWrong(20) > 20_000);
    }
}

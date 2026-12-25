using Lessons;

namespace Tests;

public class BigOTests
{
    [Fact]
    public void Lon_nhat_va_khoang_cach_nho_nhat_ngau_nhien()
    {
        var random = new Random(1);
        for (int round = 0; round < 500; round++)
        {
            int[] nums = Enumerable.Range(0, random.Next(2, 10)).Select(_ => random.Next(-50, 50)).ToArray();
            int[] sorted = nums.Order().ToArray();
            Assert.Equal(sorted[^1], BigO.FindMax(nums));
            Assert.Equal(sorted.Zip(sorted.Skip(1), (a, b) => b - a).Min(), BigO.SmallestGap(nums));
            Assert.Equal(BigOMistakes.CountMaxWrong(nums), BigOMistakes.CountMax(nums));
        }
    }

    [Theory]
    [InlineData(1, 0)]
    [InlineData(2, 1)]
    [InlineData(8, 3)]
    [InlineData(9, 4)]
    [InlineData(1_000, 10)]
    [InlineData(1_000_000, 20)]
    public void So_vong_dau(int teams, int expected)
    {
        Assert.Equal(expected, BigO.Rounds(teams));
        Assert.Equal((int)Math.Ceiling(Math.Log2(teams)), BigO.Rounds(teams));
    }

    [Fact]
    public void Hai_vong_long_nhau()
    {
        Assert.Equal(2, BigOMistakes.CountWalls([(0, 0), (5, 5)], [(0, 1), (1, 0), (9, 9)]));
        Assert.Equal(5, BigOMistakes.CountSameSpot([(0, 0), (0, 0), (5, 5)]));
    }

    [Fact]
    public void Dem_so_cap_bang_int_thi_tran()
    {
        Assert.Equal(704_982_704, BigOMistakes.PairsWrong(100_000));
        Assert.Equal(4_999_950_000, BigOMistakes.Pairs(100_000));
        Assert.Equal(28, BigOMistakes.Pairs(8));
    }
}

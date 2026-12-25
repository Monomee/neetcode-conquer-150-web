using Lessons;

namespace Tests;

public class CombinationsTests
{
    [Fact]
    public void Khop_cach_thu_moi_tap_con()
    {
        for (int n = 0; n <= 8; n++)
            for (int k = 0; k <= n; k++)
            {
                var expected = Enumerable.Range(0, 1 << n)
                    .Where(mask => int.PopCount(mask) == k)
                    .Select(mask => Enumerable.Range(1, n).Where(x => (mask >> (x - 1) & 1) == 1).ToList())
                    .OrderBy(list => string.Join(',', list));
                Assert.Equal(expected, Combinations.Combine(n, k));
                Assert.Equal(expected, CombinationsMistakes.StartRight(n, k));
            }
    }

    [Fact]
    public void Di_tiep_tu_start_thi_trung()
    {
        Assert.Contains([2, 2], CombinationsMistakes.StartWrong(3, 2));
        Assert.Equal(3, CombinationsMistakes.StartRight(3, 2).Count);
    }
}

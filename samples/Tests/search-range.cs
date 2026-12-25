using Lessons;

namespace Tests;

public class SearchRangeTests
{
    [Fact]
    public void Can_bac_hai_nguyen()
    {
        for (int n = 0; n < 3000; n++)
        {
            int expected = 0;
            while ((expected + 1) * (expected + 1) <= n) expected++;
            Assert.Equal(expected, SearchRange.Sqrt(n));
            Assert.Equal(expected, SearchRangeMistakes.EndRight(n));
        }
        Assert.Equal(46340, SearchRange.Sqrt(int.MaxValue));
    }

    [Fact]
    public void Doan_so_trong_7_lan()
    {
        for (int secret = 1; secret <= 100; secret++)
        {
            int asked = 0;
            Assert.Equal(secret, SearchRange.FirstTrue(1, 100, x => { asked++; return secret <= x; }));
            Assert.InRange(asked, 6, 7);
            Assert.Equal(secret, SearchRange.Guess(secret));
        }
    }

    [Fact]
    public void Cac_loi_hay_gap()
    {
        Assert.False(SearchRangeMistakes.TooBigWrong(50_000, int.MaxValue));
        Assert.True(SearchRangeMistakes.TooBig(50_000, int.MaxValue));
        Assert.Equal(0, SearchRangeMistakes.EndWrong(1));
        Assert.Equal(1, SearchRangeMistakes.EndRight(1));
    }
}

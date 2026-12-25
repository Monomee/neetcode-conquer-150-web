using Lessons;

namespace Tests;

public class HashUsageTests
{
    private static int FirstUniqueNaive(string s)
    {
        for (int i = 0; i < s.Length; i++)
            if (s.Count(c => c == s[i]) == 1) return i;
        return -1;
    }

    [Theory]
    [InlineData("", -1)]
    [InlineData("a", 0)]
    [InlineData("aabb", -1)]
    [InlineData("level", 2)]
    public void Ky_tu_dau_tien_khong_lap(string s, int expected) =>
        Assert.Equal(expected, HashUsage.FirstUniqueChar(s));

    [Fact]
    public void Ky_tu_dau_tien_khong_lap_ngau_nhien()
    {
        var random = new Random(1);
        for (int round = 0; round < 500; round++)
        {
            string s = new(Enumerable.Range(0, random.Next(12)).Select(_ => (char)('a' + random.Next(6))).ToArray());
            Assert.Equal(FirstUniqueNaive(s), HashUsage.FirstUniqueChar(s));
        }
    }

    [Fact]
    public void Giao_hai_mang_ngau_nhien()
    {
        var random = new Random(1);
        for (int round = 0; round < 500; round++)
        {
            int[] Make() => Enumerable.Range(0, random.Next(8)).Select(_ => random.Next(10)).ToArray();
            int[] a = Make(), b = Make();
            var expected = a.Intersect(b).Order();
            Assert.Equal(expected, HashUsage.Intersection(a, b).Order());
            Assert.Equal(expected, HashUsageMistakes.IntersectionSlow(a, b).Order());
        }
    }

    [Fact]
    public void Mang_lam_khoa_thi_khong_tim_lai_duoc()
    {
        Assert.False(HashUsageMistakes.VisitedWrong());
        Assert.True(HashUsageMistakes.Visited());
    }

    [Fact]
    public void Doc_khoa_chua_co_thi_nem_loi()
    {
        Assert.Throws<KeyNotFoundException>(() => HashUsageMistakes.CountWrong(["kiếm"]));
        Assert.Equal(2, HashUsageMistakes.Count(["kiếm", "khiên", "kiếm"])["kiếm"]);
    }
}

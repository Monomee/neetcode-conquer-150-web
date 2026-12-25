using Lessons;

namespace Tests;

public class IntroToGraphsTests
{
    [Fact]
    public void Tim_nguoi_ai_cung_tin()
    {
        var random = new Random(1);
        int found = 0;
        for (int round = 0; round < 3000; round++)
        {
            int n = random.Next(1, 5);
            var trust = new List<int[]>();
            for (int a = 1; a <= n; a++)
                for (int b = 1; b <= n; b++)
                    if (a != b && random.Next(2) == 0) trust.Add([a, b]);
            var expected = Enumerable.Range(1, n)
                .Where(p => trust.All(e => e[0] != p) && trust.Count(e => e[1] == p) == n - 1)
                .DefaultIfEmpty(-1).Single();
            if (expected > 0) found++;
            Assert.Equal(expected, IntroToGraphs.FindJudge(n, [.. trust]));
        }
        Assert.True(found > 50);
    }

    [Fact]
    public void Tong_bac_gap_doi_so_canh()
    {
        int[][] edges = [[0, 1], [1, 2], [2, 0], [2, 3]];
        Assert.Equal([2, 2, 3, 1], IntroToGraphs.Degrees(4, edges));
        Assert.Equal(2 * edges.Length, IntroToGraphs.Degrees(4, edges).Sum());
    }

    [Fact]
    public void Danh_so_tu_1()
    {
        Assert.Throws<IndexOutOfRangeException>(() => IntroToGraphsMistakes.SizeWrong(2, [[1, 2]]));
        Assert.Equal([0, 0, 1], IntroToGraphsMistakes.SizeRight(2, [[1, 2]]));
    }
}

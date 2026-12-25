using Lessons;

namespace Tests;

public class PrimTests
{
    // sáu tòa nhà dùng chung cho hai bài Prim và Kruskal
    private static readonly (int a, int b, int cost)[] Buildings =
        [(0, 1, 4), (0, 2, 3), (1, 2, 1), (1, 3, 2), (2, 3, 4), (3, 4, 2), (4, 5, 6), (2, 5, 5)];

    [Fact]
    public void Sau_toa_nha()
    {
        var cables = Enumerable.Range(0, 6).Select(_ => new List<(int, int)>()).ToArray();
        foreach (var (a, b, cost) in Buildings)
        {
            cables[a].Add((b, cost));
            cables[b].Add((a, cost));
        }
        Assert.Equal(13, PrimLesson.TreeCost(cables));
        Assert.Equal(13, KruskalLesson.CheapestTree(6, [.. Buildings]));
        Assert.Equal([0, 4, 3, 6, 8, 8], PrimLesson.Distances(cables));
    }
}

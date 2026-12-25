using Lessons;

namespace Tests;

public class SpanningTreeTests
{
    private static List<(int to, int cost)>[] Cables(int n, (int a, int b, int cost)[] edges)
    {
        var result = Enumerable.Range(0, n).Select(_ => new List<(int, int)>()).ToArray();
        foreach (var (a, b, cost) in edges)
        {
            result[a].Add((b, cost));
            result[b].Add((a, cost));
        }
        return result;
    }

    [Fact]
    public void Khop_cach_thu_moi_nhom_canh()
    {
        var random = new Random(1);
        for (int round = 0; round < 300; round++)
        {
            int n = random.Next(2, 6);
            var edges = (from a in Enumerable.Range(0, n) from b in Enumerable.Range(a + 1, n - a - 1) where random.Next(3) > 0 select (a, b, random.Next(1, 9))).ToArray();
            int expected = Enumerable.Range(0, 1 << edges.Length)
                .Select(mask => edges.Where((_, i) => (mask >> i & 1) == 1).ToArray())
                .Where(pick =>
                {
                    var groups = new UnionFind(n);
                    foreach (var (a, b, _) in pick) groups.Union(a, b);
                    return groups.Groups == 1;
                })
                .Select(pick => pick.Sum(edge => edge.Item3)).DefaultIfEmpty(-1).Min();
            Assert.Equal(expected, KruskalMistakes.ConnectedRight(n, edges));
            Assert.Equal(expected, KruskalLesson.CheapestTree(n, [.. edges]));
            if (expected < 0) continue;
            Assert.Equal(expected, PrimLesson.TreeCost(Cables(n, edges)));
        }
        Assert.Equal(5, KruskalMistakes.ConnectedWrong(3, [(0, 1, 5)]));
        Assert.Equal(-1, KruskalMistakes.ConnectedRight(3, [(0, 1, 5)]));
    }
}

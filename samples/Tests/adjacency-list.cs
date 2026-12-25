using Lessons;

namespace Tests;

public class AdjacencyListTests
{
    [Fact]
    public void Co_duong_khop_cach_loang_tren_ma_tran()
    {
        var random = new Random(1);
        for (int round = 0; round < 300; round++)
        {
            int n = random.Next(1, 8);
            int[][] edges = Enumerable.Range(0, random.Next(n + 1)).Select(_ => new[] { random.Next(n), random.Next(n) }).ToArray();
            var reach = new bool[n, n];
            for (int i = 0; i < n; i++) reach[i, i] = true;
            foreach (int[] e in edges) reach[e[0], e[1]] = reach[e[1], e[0]] = true;
            for (int k = 0; k < n; k++)
                for (int i = 0; i < n; i++)
                    for (int j = 0; j < n; j++)
                        reach[i, j] |= reach[i, k] && reach[k, j];

            var neighbors = AdjacencyList.Build(n, edges);
            for (int i = 0; i < n; i++)
                for (int j = 0; j < n; j++)
                {
                    Assert.Equal(reach[i, j], AdjacencyList.HasPath(neighbors, i, j));
                    Assert.Equal(reach[i, j], AdjacencyList.HasPathDfs(neighbors, i, j, new bool[n]));
                }
            int reachable = Enumerable.Range(0, n).Count(j => reach[0, j]);
            Assert.Equal(reachable, AdjacencyListMistakes.MarkRight(neighbors, 0));
        }
    }

    [Fact]
    public void Cac_loi_hay_gap()
    {
        // 0 nối với 1, 2, 3 và cả ba nối với 4
        var neighbors = AdjacencyList.Build(5, [[0, 1], [0, 2], [0, 3], [1, 4], [2, 4], [3, 4]]);
        Assert.Equal(5, AdjacencyListMistakes.MarkRight(neighbors, 0));
        Assert.Equal(7, AdjacencyListMistakes.MarkWrong(neighbors, 0));

        var shared = AdjacencyListMistakes.ShareWrong(3);
        shared[0].Add(1);
        Assert.Equal([1], shared[2]);
        var own = AdjacencyListMistakes.ShareRight(3);
        own[0].Add(1);
        Assert.Empty(own[2]);
    }
}

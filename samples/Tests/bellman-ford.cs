using Lessons;

namespace Tests;

public class BellmanFordTests
{
    [Fact]
    public void Khop_floyd_warshall()
    {
        const long far = 1_000_000;
        var random = new Random(1);
        int cycles = 0;
        for (int round = 0; round < 1000; round++)
        {
            int n = random.Next(2, 6);
            var edges = (from a in Enumerable.Range(0, n) from b in Enumerable.Range(0, n) where a != b && random.Next(3) == 0 select (a, b, random.Next(-2, 8))).ToArray();
            var d = new long[n, n];
            for (int i = 0; i < n; i++) for (int j = 0; j < n; j++) d[i, j] = i == j ? 0 : far;
            foreach (var (a, b, cost) in edges) d[a, b] = cost;
            for (int k = 0; k < n; k++)
                for (int i = 0; i < n; i++)
                    for (int j = 0; j < n; j++)
                        if (d[i, k] < far && d[k, j] < far) d[i, j] = Math.Min(d[i, j], d[i, k] + d[k, j]);
            bool cycle = Enumerable.Range(0, n).Any(i => d[i, i] < 0 && d[0, i] < far);
            int[]? actual = BellmanFord.Distances(n, edges, 0);
            Assert.Equal(cycle, actual is null);
            if (cycle) { cycles++; continue; }
            for (int i = 0; i < n; i++) Assert.Equal(d[0, i] >= far ? int.MaxValue / 2 : d[0, i], actual![i]);
        }
        Assert.True(cycles > 20);
    }

    [Fact]
    public void Tran_so_khi_chua_toi_duoc()
    {
        Assert.True(BellmanFordMistakes.FarWrong(3, [(1, 2, 5)])[2] < 0);
        Assert.Equal([0, int.MaxValue, int.MaxValue], BellmanFordMistakes.FarRight(3, [(1, 2, 5)]));
    }
}

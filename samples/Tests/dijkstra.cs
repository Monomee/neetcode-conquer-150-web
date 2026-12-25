using Lessons;

namespace Tests;

public class DijkstraTests
{
    [Fact]
    public void Duong_it_suc_nhat_khop_cach_noi_dan()
    {
        var random = new Random(1);
        for (int round = 0; round < 300; round++)
        {
            int rows = random.Next(1, 5), cols = random.Next(1, 5);
            int[][] h = [.. Enumerable.Range(0, rows).Select(_ => Enumerable.Range(0, cols).Select(_ => random.Next(1, 10)).ToArray())];
            var best = new int[rows, cols];
            for (int r = 0; r < rows; r++) for (int c = 0; c < cols; c++) best[r, c] = r + c == 0 ? 0 : 99;
            for (int again = 0; again < rows * cols; again++)
                for (int r = 0; r < rows; r++)
                    for (int c = 0; c < cols; c++)
                        foreach (var (a, b) in new[] { (r - 1, c), (r + 1, c), (r, c - 1), (r, c + 1) })
                            if (a >= 0 && a < rows && b >= 0 && b < cols)
                                best[r, c] = Math.Min(best[r, c], Math.Max(best[a, b], Math.Abs(h[a][b] - h[r][c])));
            Assert.Equal(best[rows - 1, cols - 1], Dijkstra.MinimumEffort(h));
        }
    }

    [Fact]
    public void Chot_som_thi_sai()
    {
        // 0 tới 1 đi thẳng mất 9, vòng qua 2 chỉ mất 3
        List<(int, int)>[] roads = [[(1, 9), (2, 1)], [], [(1, 2)]];
        Assert.Equal([0, 9, 1], DijkstraMistakes.MarkWrong(roads));
        Assert.Equal([0, 3, 1], DijkstraMistakes.MarkRight(roads));
    }
}

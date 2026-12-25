using Lessons;

namespace Tests;

public class MatrixBfsTests
{
    private static int[][] Fill(Random random, int rows, int cols, int walls) =>
        Enumerable.Range(0, rows).Select(_ => Enumerable.Range(0, cols).Select(_ => random.Next(10) < walls ? 1 : 0).ToArray()).ToArray();

    // Bellman-Ford trên lưới: nới tới khi không đổi
    private static int[,] Distances(int[][] grid, Func<int, int, bool> source, Func<int, int, bool> open)
    {
        int rows = grid.Length, cols = grid[0].Length;
        var d = new int[rows, cols];
        for (int i = 0; i < rows; i++) for (int j = 0; j < cols; j++) d[i, j] = source(i, j) ? 0 : 1000;
        for (int round = 0; round < rows * cols; round++)
            for (int i = 0; i < rows; i++)
                for (int j = 0; j < cols; j++)
                {
                    if (!open(i, j)) continue;
                    if (i > 0 && open(i - 1, j)) d[i, j] = Math.Min(d[i, j], d[i - 1, j] + 1);
                    if (j > 0 && open(i, j - 1)) d[i, j] = Math.Min(d[i, j], d[i, j - 1] + 1);
                    if (i + 1 < rows && open(i + 1, j)) d[i, j] = Math.Min(d[i, j], d[i + 1, j] + 1);
                    if (j + 1 < cols && open(i, j + 1)) d[i, j] = Math.Min(d[i, j], d[i, j + 1] + 1);
                }
        return d;
    }

    [Fact]
    public void Khop_cach_noi_dan()
    {
        var random = new Random(1);
        for (int round = 0; round < 300; round++)
        {
            int[][] grid = Fill(random, random.Next(1, 6), random.Next(1, 6), 3);
            int rows = grid.Length, cols = grid[0].Length;
            var d = Distances(grid, (i, j) => i == 0 && j == 0 && grid[0][0] == 0, (i, j) => grid[i][j] == 0);
            int expected = d[rows - 1, cols - 1] >= 1000 ? -1 : d[rows - 1, cols - 1];
            Assert.Equal(expected, MatrixBfs.ShortestPath(grid));

            grid[random.Next(rows)][random.Next(cols)] = 0;
            var near = Distances(grid, (i, j) => grid[i][j] == 0, (_, _) => true);
            int[][] actual = MatrixBfs.NearestZero(grid);
            for (int i = 0; i < rows; i++) for (int j = 0; j < cols; j++) Assert.Equal(near[i, j], actual[i][j]);
        }
    }

    [Fact]
    public void Dem_thua_vong_cuoi()
    {
        Assert.Equal(4, MatrixBfsMistakes.RoundsWrong(4));
        Assert.Equal(3, MatrixBfsMistakes.RoundsRight(4));
        Assert.Equal(0, MatrixBfsMistakes.RoundsRight(1));
    }
}

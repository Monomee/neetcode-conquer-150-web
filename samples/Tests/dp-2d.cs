using Lessons;

namespace Tests;

public class GridDpTests
{
    private static int Try(int[][] grid, int r, int c) =>
        r == 0 && c == 0 ? grid[0][0]
        : grid[r][c] + Math.Min(r > 0 ? Try(grid, r - 1, c) : 9999, c > 0 ? Try(grid, r, c - 1) : 9999);

    [Fact]
    public void Khop_cach_thu_het()
    {
        var random = new Random(1);
        bool wrong = false;
        for (int round = 0; round < 300; round++)
        {
            int rows = random.Next(1, 6), cols = random.Next(1, 6);
            int[][] grid = [.. Enumerable.Range(0, rows).Select(_ => Enumerable.Range(0, cols).Select(_ => random.Next(10)).ToArray())];
            int expected = Try(grid, rows - 1, cols - 1);
            Assert.Equal(expected, GridDp.MinPathSum(grid));
            Assert.Equal(expected, GridDp.OneRow(grid));
            Assert.Equal(expected, GridDpMistakes.BorderRight(grid));
            wrong |= expected != GridDpMistakes.BorderWrong(grid);
        }
        Assert.True(wrong);
        // ví dụ dùng trong bài: một hàng thì bản sai chỉ trả về ô cuối
        Assert.Equal(3, GridDpMistakes.BorderWrong([[1, 2, 3]]));
        Assert.Equal(6, GridDpMistakes.BorderRight([[1, 2, 3]]));
    }

    [Fact]
    public void Mang_rang_cua()
    {
        Assert.Throws<NullReferenceException>(() => GridDpMistakes.JaggedWrong(2, 2));
        Assert.Equal(1, GridDpMistakes.JaggedRight(2, 2)[0][0]);
    }
}

using Lessons;

namespace Tests;

public class MatrixDfsTests
{
    [Fact]
    public void To_dung_vung_cung_mau()
    {
        var random = new Random(1);
        for (int round = 0; round < 300; round++)
        {
            int rows = random.Next(1, 6), cols = random.Next(1, 6);
            int[][] image = Enumerable.Range(0, rows).Select(_ => Enumerable.Range(0, cols).Select(_ => random.Next(2)).ToArray()).ToArray();
            int r = random.Next(rows), c = random.Next(cols), color = random.Next(3), old = image[r][c];

            // loang bằng cách lặp tới khi không đổi nữa
            var inside = new bool[rows, cols];
            inside[r, c] = true;
            for (bool changed = true; changed;)
            {
                changed = false;
                for (int i = 0; i < rows; i++)
                    for (int j = 0; j < cols; j++)
                        if (!inside[i, j] && image[i][j] == old &&
                            ((i > 0 && inside[i - 1, j]) || (j > 0 && inside[i, j - 1]) ||
                             (i + 1 < rows && inside[i + 1, j]) || (j + 1 < cols && inside[i, j + 1])))
                            inside[i, j] = changed = true;
            }
            int[][] expected = image.Select((line, i) => line.Select((x, j) => inside[i, j] ? color : x).ToArray()).ToArray();
            int[][] copy = image.Select(line => line.ToArray()).ToArray();
            MatrixDfsMistakes.SameRight(copy, r, c, color);
            Assert.Equal(expected, copy);
            MatrixDfs.FloodFill(image, r, c, color);
            Assert.Equal(expected, image);
        }
    }

    [Fact]
    public void Cac_loi_hay_gap()
    {
        int[][] image = [[1, 1], [1, 1]];
        Assert.Throws<IndexOutOfRangeException>(() => MatrixDfsMistakes.BoundsWrong(image, -1, 0, 1));
        Assert.False(MatrixDfsMistakes.BoundsRight(image, -1, 0, 1));
        Assert.Throws<InsufficientExecutionStackException>(() => MatrixDfsMistakes.SameWrong(image, 0, 0, 1, 1));
    }
}

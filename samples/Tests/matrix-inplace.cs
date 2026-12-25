using Lessons;

namespace Tests;

public class MatrixInplaceTests
{
    private static int[][] Numbered(int n) =>
        Enumerable.Range(0, n).Select(r => Enumerable.Range(r * n + 1, n).ToArray()).ToArray();

    [Fact]
    public void Chuyen_vi_va_tong_duong_cheo()
    {
        for (int n = 0; n < 7; n++)
        {
            int[][] a = Numbered(n), before = Numbered(n);
            MatrixInplace.Transpose(a);
            int sum = 0;
            for (int r = 0; r < n; r++)
                for (int c = 0; c < n; c++)
                {
                    Assert.Equal(before[r][c], a[c][r]);
                    if (r == c || r + c == n - 1) sum += before[r][c];
                }
            Assert.Equal(sum, MatrixInplace.DiagonalSum(before));

            int[][] once = Numbered(n);
            MatrixInplaceMistakes.SwapOnce(once);
            Assert.Equal(a, once);
        }
    }

    [Fact]
    public void Cac_loi_hay_gap()
    {
        int[][] a = Numbered(3);
        MatrixInplaceMistakes.SwapTwice(a);
        Assert.Equal(Numbered(3), a); // đổi hai lần nên y như cũ

        int[][] shared = MatrixInplaceMistakes.SharedRow(3);
        shared[0][1] = 7;
        Assert.Equal(7, shared[2][1]);

        int[][] own = MatrixInplaceMistakes.OwnRows(3);
        own[0][1] = 7;
        Assert.Equal(0, own[2][1]);
    }
}

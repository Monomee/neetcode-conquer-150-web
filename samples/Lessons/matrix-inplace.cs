namespace Lessons;

public static class MatrixInplace
{
    #region transpose
    // a là ma trận vuông
    public static void Transpose(int[][] a)
    {
        for (int r = 0; r < a.Length; r++) //# row
        {
            for (int c = r + 1; c < a.Length; c++)
                (a[r][c], a[c][r]) = (a[c][r], a[r][c]); //# swap
        }
    }
    #endregion

    #region diagonals
    public static int DiagonalSum(int[][] a)
    {
        int n = a.Length, sum = 0;
        for (int r = 0; r < n; r++)
        {
            sum += a[r][r];
            int c = n - 1 - r;
            // n lẻ: ô chính giữa thuộc cả hai đường
            if (c != r)
                sum += a[r][c];
        }
        return sum;
    }
    #endregion
}

public static class MatrixInplaceMistakes
{
    public static void SwapTwice(int[][] a)
    {
        #region twice-wrong
        for (int r = 0; r < a.Length; r++)
            // đổi (0, 1), rồi lại đổi (1, 0)
            for (int c = 0; c < a.Length; c++)
                (a[r][c], a[c][r]) = (a[c][r], a[r][c]);
        #endregion
    }

    public static void SwapOnce(int[][] a)
    {
        #region twice-right
        for (int r = 0; r < a.Length; r++)
            // chỉ đi nửa trên đường chéo
            for (int c = r + 1; c < a.Length; c++)
                (a[r][c], a[c][r]) = (a[c][r], a[r][c]);
        #endregion
    }

    public static int[][] SharedRow(int n)
    {
        #region shared-wrong
        var grid = new int[n][];
        // mọi hàng trỏ tới cùng một mảng
        Array.Fill(grid, new int[n]);
        #endregion
        return grid;
    }

    public static int[][] OwnRows(int n)
    {
        #region shared-right
        var grid = new int[n][];
        // mỗi hàng một mảng riêng
        for (int r = 0; r < n; r++)
            grid[r] = new int[n];
        #endregion
        return grid;
    }
}

namespace Lessons;

public static class GridDp
{
    #region table
    // chỉ đi sang phải hoặc xuống dưới, tổng các ô đi qua nhỏ nhất
    public static int MinPathSum(int[][] grid)
    {
        int rows = grid.Length, cols = grid[0].Length;
        var dp = new int[rows, cols];
        for (int r = 0; r < rows; r++)
            for (int c = 0; c < cols; c++)
            {
                int before;
                if (r == 0 && c == 0) before = 0; //# first
                else if (r == 0) before = dp[r, c - 1]; //# top
                else if (c == 0) before = dp[r - 1, c]; //# side
                else before = Math.Min(dp[r - 1, c], dp[r, c - 1]); //# both
                dp[r, c] = grid[r][c] + before;
            }
        return dp[rows - 1, cols - 1]; //# done
    }
    #endregion

    #region row
    public static int OneRow(int[][] grid)
    {
        var dp = new int[grid[0].Length];
        Array.Fill(dp, int.MaxValue);
        dp[0] = 0;
        foreach (int[] row in grid)
        {
            dp[0] += row[0];
            for (int c = 1; c < dp.Length; c++)
                // dp[c] còn là hàng trên, dp[c - 1] đã là hàng này
                dp[c] = row[c] + Math.Min(dp[c], dp[c - 1]);
        }
        return dp[^1];
    }
    #endregion
}

public static class GridDpMistakes
{
    public static int BorderWrong(int[][] grid)
    {
        int rows = grid.Length, cols = grid[0].Length;
        #region border-wrong
        // viền ngoài toàn số 0: hàng đầu tưởng được đi miễn phí
        var dp = new int[rows + 1, cols + 1];
        for (int r = 1; r <= rows; r++)
            for (int c = 1; c <= cols; c++)
                dp[r, c] = grid[r - 1][c - 1]
                    + Math.Min(dp[r - 1, c], dp[r, c - 1]);
        #endregion
        return dp[rows, cols];
    }

    public static int BorderRight(int[][] grid)
    {
        int rows = grid.Length, cols = grid[0].Length;
        #region border-right
        // viền là vô cực, chừa một lối vào ô đầu tiên
        var dp = new int[rows + 1, cols + 1];
        for (int r = 0; r <= rows; r++) dp[r, 0] = int.MaxValue;
        for (int c = 0; c <= cols; c++) dp[0, c] = int.MaxValue;
        dp[0, 1] = 0;
        for (int r = 1; r <= rows; r++)
            for (int c = 1; c <= cols; c++)
                dp[r, c] = grid[r - 1][c - 1]
                    + Math.Min(dp[r - 1, c], dp[r, c - 1]);
        #endregion
        return dp[rows, cols];
    }

    public static int[][] JaggedWrong(int rows, int cols)
    {
        #region jagged-wrong
        // mới có các hàng rỗng, chưa có ô nào
        var dp = new int[rows][];
        dp[0][0] = 1; // NullReferenceException
        #endregion
        return dp;
    }

    public static int[][] JaggedRight(int rows, int cols)
    {
        #region jagged-right
        // tạo từng hàng, hoặc dùng int[rows, cols]
        var dp = new int[rows][];
        for (int r = 0; r < rows; r++) dp[r] = new int[cols];
        dp[0][0] = 1;
        #endregion
        return dp;
    }
}

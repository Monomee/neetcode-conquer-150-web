namespace Lessons;

public static class Knapsack01
{
    #region table
    // mỗi món lấy nhiều nhất một lần, tổng nặng không quá capacity
    public static int Table(int[] weights, int[] values, int capacity)
    {
        int n = weights.Length;
        var dp = new int[n + 1, capacity + 1]; // hàng 0: chưa xét món nào
        for (int i = 1; i <= n; i++)
        {
            int w = weights[i - 1], v = values[i - 1];
            for (int c = 0; c <= capacity; c++)
            {
                dp[i, c] = dp[i - 1, c]; // không lấy
                if (c >= w) // lấy: chừa chỗ w ở hàng trên
                    dp[i, c] = Math.Max(dp[i, c], dp[i - 1, c - w] + v);
            }
        }
        return dp[n, capacity];
    }
    #endregion

    #region row
    public static int OneRow(int[] weights, int[] values, int capacity)
    {
        var dp = new int[capacity + 1]; //# start
        for (int i = 0; i < weights.Length; i++)
        {
            int w = weights[i], v = values[i]; //# item
            for (int c = capacity; c >= w; c--) // giảm dần
                dp[c] = Math.Max(dp[c], dp[c - w] + v); //# try
        }
        return dp[capacity]; //# done
    }
    #endregion
}

public static class Knapsack01Mistakes
{
    public static int DirectionWrong(int[] weights, int[] values, int capacity)
    {
        var dp = new int[capacity + 1];
        for (int i = 0; i < weights.Length; i++)
        {
            int w = weights[i], v = values[i];
            #region direction-wrong
            // dp[c - w] vừa được tính với chính món này
            for (int c = w; c <= capacity; c++)
                dp[c] = Math.Max(dp[c], dp[c - w] + v);
            #endregion
        }
        return dp[capacity];
    }

    public static int DirectionRight(int[] weights, int[] values, int capacity)
    {
        var dp = new int[capacity + 1];
        for (int i = 0; i < weights.Length; i++)
        {
            int w = weights[i], v = values[i];
            #region direction-right
            // dp[c - w] chưa bị sửa, vẫn là số của hàng trên
            for (int c = capacity; c >= w; c--)
                dp[c] = Math.Max(dp[c], dp[c - w] + v);
            #endregion
        }
        return dp[capacity];
    }
}

namespace Lessons;

public static class KnapsackUnbounded
{
    #region rod
    // prices[i] là giá của khúc dài i + 1
    // cắt thanh dài n sao cho bán được nhiều nhất
    public static int CutRod(int[] prices, int n)
    {
        var dp = new int[n + 1]; // dp[c]: tiền nhiều nhất từ thanh dài c
        for (int c = 1; c <= n; c++)
            for (int i = 0; i < prices.Length && i < c; i++)
                dp[c] = Math.Max(dp[c], dp[c - i - 1] + prices[i]);
        return dp[n];
    }
    #endregion

    #region squares
    // ít số chính phương nhất có tổng bằng n
    public static int PerfectSquares(int n)
    {
        var dp = new int[n + 1];
        Array.Fill(dp, n + 1); // lớn hơn mọi đáp án thật
        dp[0] = 0; //# start
        for (int root = 1; root * root <= n; root++)
        {
            int square = root * root; //# item
            for (int c = square; c <= n; c++) // tăng dần: được dùng lại
                dp[c] = Math.Min(dp[c], dp[c - square] + 1); //# try
        }
        return dp[n]; //# done
    }
    #endregion
}

public static class KnapsackUnboundedMistakes
{
    public static int InfiniteWrong(int[] weights, int n)
    {
        #region infinite-wrong
        var dp = new int[n + 1];
        Array.Fill(dp, int.MaxValue);
        dp[0] = 0;
        foreach (int w in weights)
            for (int c = w; c <= n; c++)
                // int.MaxValue + 1 thành số âm rất nhỏ
                dp[c] = Math.Min(dp[c], dp[c - w] + 1);
        #endregion
        return dp[n];
    }

    public static int InfiniteRight(int[] weights, int n)
    {
        #region infinite-right
        var dp = new int[n + 1];
        Array.Fill(dp, n + 1); // đủ lớn, cộng 1 vẫn an toàn
        dp[0] = 0;
        foreach (int w in weights)
            for (int c = w; c <= n; c++)
                dp[c] = Math.Min(dp[c], dp[c - w] + 1);
        #endregion
        return dp[n];
    }
}

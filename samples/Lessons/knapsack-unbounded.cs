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
    // best là đáp án đang có, so với việc thêm một món vào ô chưa ghép được
    public static int InfiniteWrong(int best)
    {
        #region infinite-wrong
        // ô chưa ghép được mang số lớn nhất của int
        int infinite = int.MaxValue;
        // thêm một món: tràn thành số âm, luôn thắng
        return Math.Min(best, infinite + 1);
        #endregion
    }

    public static int InfiniteRight(int best, int n)
    {
        #region infinite-right
        // lớn hơn mọi đáp án thật là đủ
        int infinite = n + 1;
        // thêm một món: vẫn lớn, không bao giờ thắng
        return Math.Min(best, infinite + 1);
        #endregion
    }
}

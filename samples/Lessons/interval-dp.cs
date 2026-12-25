namespace Lessons;

public static class MatrixChain
{
    #region chain
    // ma trận thứ i có sizes[i] hàng và sizes[i + 1] cột
    public static int MinMultiplications(int[] sizes)
    {
        int n = sizes.Length - 1;
        var dp = new int[n, n]; // đoạn một ma trận: 0 phép //# start
        for (int length = 2; length <= n; length++) // đoạn ngắn trước
            for (int l = 0; l + length <= n; l++)
            {
                int r = l + length - 1;
                dp[l, r] = int.MaxValue;
                for (int cut = l; cut < r; cut++) // nhát cắt cuối cùng
                {
                    int last = sizes[l] * sizes[cut + 1] * sizes[r + 1];
                    int cost = dp[l, cut] + dp[cut + 1, r] + last;
                    dp[l, r] = Math.Min(dp[l, r], cost); //# cut
                }
            }
        return dp[0, n - 1]; //# done
    }
    #endregion
}

public static class MatrixChainMistakes
{
    private static void Fill(int[,] dp, int[] sizes, int l, int r)
    {
        if (l == r) return;
        dp[l, r] = int.MaxValue;
        for (int cut = l; cut < r; cut++)
            dp[l, r] = Math.Min(dp[l, r], dp[l, cut] + dp[cut + 1, r] + sizes[l] * sizes[cut + 1] * sizes[r + 1]);
    }

    public static int OrderWrong(int[] sizes)
    {
        int n = sizes.Length - 1;
        var dp = new int[n, n];
        #region order-wrong
        // dp[cut + 1, r] nằm ở hàng dưới, lúc này còn là 0
        for (int l = 0; l < n; l++)
            for (int r = l; r < n; r++)
                Fill(dp, sizes, l, r);
        #endregion
        return dp[0, n - 1];
    }

    public static int OrderRight(int[] sizes)
    {
        int n = sizes.Length - 1;
        var dp = new int[n, n];
        #region order-right
        // xong hết đoạn ngắn rồi mới tới đoạn dài
        for (int length = 1; length <= n; length++)
            for (int l = 0; l + length <= n; l++)
                Fill(dp, sizes, l, l + length - 1);
        #endregion
        return dp[0, n - 1];
    }
}

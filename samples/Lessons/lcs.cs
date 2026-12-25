namespace Lessons;

public static class TwoStrings
{
    #region delete
    // xóa ít ký tự nhất ở cả hai bên để s và t giống nhau
    public static int MinDeletions(string s, string t)
    {
        var dp = new int[s.Length + 1, t.Length + 1];
        for (int i = 0; i <= s.Length; i++) dp[i, 0] = i; // xóa hết s
        for (int j = 0; j <= t.Length; j++) dp[0, j] = j; // xóa hết t //# border

        for (int i = 1; i <= s.Length; i++)
            for (int j = 1; j <= t.Length; j++)
                if (s[i - 1] == t[j - 1])
                    dp[i, j] = dp[i - 1, j - 1]; // khớp: đi chéo //# match
                else
                    dp[i, j] = 1 + Math.Min(dp[i - 1, j], dp[i, j - 1]); //# drop
        return dp[s.Length, t.Length]; //# done
    }
    #endregion
}

public static class TwoStringsMistakes
{
    private static int Run(string s, string t, bool border, Func<int, int, bool> same)
    {
        var dp = new int[s.Length + 1, t.Length + 1];
        if (border)
        {
            #region border-right
            // chuỗi kia rỗng thì phải xóa hết chuỗi này
            for (int i = 0; i <= s.Length; i++) dp[i, 0] = i;
            for (int j = 0; j <= t.Length; j++) dp[0, j] = j;
            #endregion
        }
        else
        {
            #region border-wrong
            // hàng 0 và cột 0 để nguyên số 0
            for (int i = 0; i <= s.Length; i++) dp[i, 0] = 0;
            for (int j = 0; j <= t.Length; j++) dp[0, j] = 0;
            #endregion
        }
        for (int i = 1; i <= s.Length; i++)
            for (int j = 1; j <= t.Length; j++)
                dp[i, j] = same(i, j) ? dp[i - 1, j - 1] : 1 + Math.Min(dp[i - 1, j], dp[i, j - 1]);
        return dp[s.Length, t.Length];
    }

    public static int BorderWrong(string s, string t) => Run(s, t, false, (i, j) => s[i - 1] == t[j - 1]);

    public static int IndexWrong(string s, string t) => Run(s, t, true, (i, j) =>
    {
        #region index-wrong
        // dp[i, j] nói về i ký tự đầu, ký tự cuối là s[i - 1]
        bool same = s[i] == t[j]; // vượt mảng khi i = s.Length
        #endregion
        return same;
    });

    public static int IndexRight(string s, string t) => Run(s, t, true, (i, j) =>
    {
        #region index-right
        // i là SỐ KÝ TỰ, không phải vị trí
        bool same = s[i - 1] == t[j - 1];
        #endregion
        return same;
    });
}

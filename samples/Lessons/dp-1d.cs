namespace Lessons;

public static class Dp1D
{
    #region memo
    public static int FibMemo(int n)
    {
        var memo = new int?[n + 1]; // null là chưa tính

        int Fib(int i)
        {
            if (i < 2) return i;
            if (memo[i] is int known) return known;
            int value = Fib(i - 1) + Fib(i - 2);
            memo[i] = value; // cất trước khi trả về
            return value;
        }

        return Fib(n);
    }
    #endregion

    #region table
    public static int FibTable(int n)
    {
        if (n < 2) return n;
        var dp = new int[n + 1];
        dp[1] = 1; // dp[0] đã là 0
        for (int i = 2; i <= n; i++)
            dp[i] = dp[i - 1] + dp[i - 2];
        return dp[n];
    }
    #endregion

    #region tribonacci
    // mỗi số bằng tổng ba số trước, chỉ giữ ba biến
    public static int Tribonacci(int n)
    {
        int a = 0, b = 1, c = 1;
        for (int i = 0; i < n; i++)
            (a, b, c) = (b, c, a + b + c);
        return a;
    }
    #endregion

    #region break
    // tách n thành ít nhất hai số dương, tích lớn nhất là bao nhiêu
    public static int IntegerBreak(int n)
    {
        var dp = new int[n + 1]; // dp[i]: đáp án khi phải tách i //# start
        for (int i = 2; i <= n; i++)
        {
            for (int j = 1; j < i; j++)
            {
                // phần còn lại: để nguyên, hoặc tách tiếp
                int rest = Math.Max(i - j, dp[i - j]);
                dp[i] = Math.Max(dp[i], j * rest); //# try
            }
        }
        return dp[n]; //# done
    }
    #endregion

    #region ending
    // đoạn tăng liên tiếp dài nhất
    public static int LongestRun(int[] nums)
    {
        int best = 0;
        var dp = new int[nums.Length]; // đoạn kết thúc ĐÚNG tại i
        for (int i = 0; i < nums.Length; i++)
        {
            dp[i] = 1;
            if (i > 0 && nums[i] > nums[i - 1]) dp[i] = dp[i - 1] + 1;
            best = Math.Max(best, dp[i]);
        }
        return best; // không phải dp[^1]
    }
    #endregion
}

public static class Dp1DMistakes
{
    public static int SizeWrong(int n)
    {
        #region size-wrong
        // ô cuối có chỉ số n - 1, không có dp[n]
        var dp = new int[n];
        dp[1] = 1;
        for (int i = 2; i <= n; i++)
            dp[i] = dp[i - 1] + dp[i - 2];
        #endregion
        return dp[n];
    }

    public static int SizeRight(int n)
    {
        #region size-right
        // từ 0 tới n có n + 1 ô
        var dp = new int[n + 1];
        dp[1] = 1;
        for (int i = 2; i <= n; i++)
            dp[i] = dp[i - 1] + dp[i - 2];
        #endregion
        return dp[n];
    }

    // cùng công thức với Fibonacci nhưng mọi đáp án đều là 0, đếm số lần gọi
    public static int UnsetWrong(int n)
    {
        int calls = 0;
        var memo = new int[n + 1];
        int Zero(int i)
        {
            #region unset-wrong
            // 0 vừa là "chưa tính" vừa là đáp án thật
            if (memo[i] != 0) return memo[i];
            #endregion
            calls++;
            if (i < 2) return 0;
            return memo[i] = Zero(i - 1) + Zero(i - 2);
        }
        Zero(n);
        return calls;
    }

    public static int UnsetRight(int n)
    {
        int calls = 0;
        var memo = new int?[n + 1];
        int Zero(int i)
        {
            #region unset-right
            // null chỉ có một nghĩa: chưa tính
            if (memo[i] is int known) return known;
            #endregion
            calls++;
            int value = i < 2 ? 0 : Zero(i - 1) + Zero(i - 2);
            memo[i] = value;
            return value;
        }
        Zero(n);
        return calls;
    }
}

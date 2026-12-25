namespace Lessons;

public static class SearchRange
{
    #region first-true
    // số nhỏ nhất trong [l, r] mà ok trả về true
    public static int FirstTrue(int l, int r, Func<int, bool> ok)
    {
        while (l < r)
        {
            int mid = l + (r - l) / 2;
            if (ok(mid)) r = mid; //# yes
            else l = mid + 1; //# no
        }
        return l; //# done
    }
    #endregion

    public static int Guess(int secret)
    {
        #region guess
        // "số bí mật có <= x không?"
        int found = FirstTrue(1, 100, x => secret <= x);
        #endregion
        return found;
    }

    #region sqrt
    // số lớn nhất có bình phương <= n, với n >= 0
    public static int Sqrt(int n)
    {
        // tìm số nhỏ nhất có bình phương > n
        long l = 1, r = (long)n + 1; //# init
        while (l < r)
        {
            long mid = l + (r - l) / 2;
            if (mid * mid > n) r = mid; //# yes
            else l = mid + 1; //# no
        }
        return (int)(l - 1); //# done
    }
    #endregion
}

public static class SearchRangeMistakes
{
    public static bool TooBigWrong(int mid, int n)
    {
        #region multiply-wrong
        // mid = 50_000: 2,5 tỷ vượt quá int, thành số âm
        bool tooBig = mid * mid > n;
        #endregion
        return tooBig;
    }

    public static bool TooBig(int mid, int n)
    {
        #region multiply-right
        // đổi một vế sang long trước khi nhân
        bool tooBig = (long)mid * mid > n;
        #endregion
        return tooBig;
    }

    public static int EndWrong(int n)
    {
        #region end-wrong
        // n = 1: số cần tìm là 2, nằm ngoài [1, 1]
        long l = 1, r = n;
        #endregion
        return Run(l, r, n);
    }

    public static int EndRight(int n)
    {
        #region end-right
        // n + 1 chắc chắn có bình phương lớn hơn n
        long l = 1, r = (long)n + 1;
        #endregion
        return Run(l, r, n);
    }

    private static int Run(long l, long r, int n)
    {
        while (l < r)
        {
            long mid = l + (r - l) / 2;
            if (mid * mid > n) r = mid;
            else l = mid + 1;
        }
        return (int)(l - 1);
    }
}

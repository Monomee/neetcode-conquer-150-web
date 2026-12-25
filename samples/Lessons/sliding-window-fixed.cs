namespace Lessons;

public static class SlidingWindowFixed
{
    #region max-average
    // giả sử 1 <= k <= nums.Length
    public static double MaxAverage(int[] nums, int k)
    {
        int best = int.MinValue;
        int sum = 0; //# init
        for (int r = 0; r < nums.Length; r++)
        {
            sum += nums[r]; //# add
            if (r >= k - 1)
            {
                best = Math.Max(best, sum); //# record
                sum -= nums[r - k + 1]; //# remove
            }
        }
        return (double)best / k; //# done
    }
    #endregion
}

public static class SlidingWindowFixedMistakes
{
    public static int OffByOneWrong(int[] nums, int k)
    {
        int best = int.MinValue, sum = 0;
        for (int r = 0; r < nums.Length; r++)
        {
            #region off-by-one-wrong
            sum += nums[r];
            if (r >= k - 1)
            {
                best = Math.Max(best, sum);
                // k = 3, r = 2: thành nums[-1]
                sum -= nums[r - k];
            }
            #endregion
        }
        return best;
    }

    public static int OffByOne(int[] nums, int k)
    {
        int best = int.MinValue, sum = 0;
        for (int r = 0; r < nums.Length; r++)
        {
            #region off-by-one-right
            sum += nums[r];
            if (r >= k - 1)
            {
                best = Math.Max(best, sum);
                // k = 3, r = 2: đúng là nums[0]
                sum -= nums[r - k + 1];
            }
            #endregion
        }
        return best;
    }

    public static int TooEarlyWrong(int[] nums, int k)
    {
        int best = int.MinValue, sum = 0;
        for (int r = 0; r < nums.Length; r++)
        {
            #region too-early-wrong
            sum += nums[r];
            // lúc đầu mới có 1 số cũng ghi
            best = Math.Max(best, sum);
            if (r >= k - 1)
                sum -= nums[r - k + 1];
            #endregion
        }
        return best;
    }

    public static int TooEarly(int[] nums, int k)
    {
        int best = int.MinValue, sum = 0;
        for (int r = 0; r < nums.Length; r++)
        {
            #region too-early-right
            sum += nums[r];
            // đủ k số mới được ghi
            if (r >= k - 1)
            {
                best = Math.Max(best, sum);
                sum -= nums[r - k + 1];
            }
            #endregion
        }
        return best;
    }

    public static double StartAtZeroWrong(int[] sums, int k)
    {
        #region start-wrong
        // mọi tổng đều âm thì best kẹt ở 0
        int best = 0;
        foreach (int sum in sums)
            best = Math.Max(best, sum);
        // int chia int: mất phần thập phân
        double average = best / k;
        #endregion
        return average;
    }

    public static double StartLow(int[] sums, int k)
    {
        #region start-right
        int best = int.MinValue;
        foreach (int sum in sums)
            best = Math.Max(best, sum);
        // đổi sang double trước khi chia
        double average = (double)best / k;
        #endregion
        return average;
    }
}

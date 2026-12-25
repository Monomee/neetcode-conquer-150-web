namespace Lessons;

public static class SlidingWindowVariable
{
    #region min-length
    // giả sử target > 0 và nums không có số âm
    public static int MinLength(int target, int[] nums)
    {
        int best = int.MaxValue;
        int l = 0, sum = 0; //# init
        for (int r = 0; r < nums.Length; r++)
        {
            sum += nums[r]; //# grow
            while (sum >= target)
            {
                best = Math.Min(best, r - l + 1); //# record
                sum -= nums[l]; //# shrink
                l++;
            }
        }
        return best == int.MaxValue ? 0 : best; //# done
    }
    #endregion
}

public static class SlidingWindowVariableMistakes
{
    public static int ShrinkOnceWrong(int target, int[] nums)
    {
        int best = int.MaxValue, l = 0, sum = 0;
        for (int r = 0; r < nums.Length; r++)
        {
            #region if-wrong
            sum += nums[r];
            // 1, 1, 1, 5 và target = 5: trả về 4
            if (sum >= target)
            {
                best = Math.Min(best, r - l + 1);
                sum -= nums[l];
                l++;
            }
            #endregion
        }
        return best == int.MaxValue ? 0 : best;
    }

    public static int ShrinkFully(int target, int[] nums)
    {
        int best = int.MaxValue, l = 0, sum = 0;
        for (int r = 0; r < nums.Length; r++)
        {
            #region if-right
            sum += nums[r];
            // co tới khi hết đủ: trả về 1
            while (sum >= target)
            {
                best = Math.Min(best, r - l + 1);
                sum -= nums[l];
                l++;
            }
            #endregion
        }
        return best == int.MaxValue ? 0 : best;
    }

    public static int RecordLateWrong(int target, int[] nums)
    {
        int best = int.MaxValue, l = 0, sum = 0;
        for (int r = 0; r < nums.Length; r++)
        {
            sum += nums[r];
            #region late-wrong
            while (sum >= target)
            {
                sum -= nums[l];
                l++;
                // đoạn này có thể đã thiếu rồi
                best = Math.Min(best, r - l + 1);
            }
            #endregion
        }
        return best == int.MaxValue ? 0 : best;
    }

    public static int RecordFirst(int target, int[] nums)
    {
        int best = int.MaxValue, l = 0, sum = 0;
        for (int r = 0; r < nums.Length; r++)
        {
            sum += nums[r];
            #region late-right
            while (sum >= target)
            {
                // ghi lúc còn chắc chắn là đủ
                best = Math.Min(best, r - l + 1);
                sum -= nums[l];
                l++;
            }
            #endregion
        }
        return best == int.MaxValue ? 0 : best;
    }
}

namespace Lessons;

#region range-sum
public class RangeSum
{
    private readonly long[] prefix;

    public RangeSum(int[] nums)
    {
        // Dài hơn nums một ô, prefix[0] = 0
        prefix = new long[nums.Length + 1];
        for (int i = 0; i < nums.Length; i++)
            prefix[i + 1] = prefix[i] + nums[i];
    }

    public long Sum(int l, int r) =>
        prefix[r + 1] - prefix[l];
}
#endregion

public static class PrefixSums
{
    #region count-subarrays
    public static int CountSubarrays(int[] nums, int k)
    {
        #region empty-seen-right
        var seen = new Dictionary<long, int> { [0] = 1 }; //# init
        #endregion
        long sum = 0;
        int count = 0;
        foreach (int x in nums)
        {
            sum += x; //# add
            count += seen.GetValueOrDefault(sum - k); //# lookup
            seen[sum] = seen.GetValueOrDefault(sum) + 1; //# store
        }
        return count; //# done
    }
    #endregion
}

public static class PrefixSumsMistakes
{
    public static long SumWrong(int[] nums, int l, int r)
    {
        #region no-zero-wrong
        // prefix[i] = tổng tới hết nums[i]
        var prefix = new long[nums.Length];
        long sum = 0;
        for (int i = 0; i < nums.Length; i++)
            prefix[i] = sum += nums[i];
        // l = 0 thì đọc prefix[-1]
        return prefix[r] - prefix[l - 1];
        #endregion
    }

    public static int[] BuildWrong(int[] nums)
    {
        #region overflow-wrong
        var prefix = new int[nums.Length + 1];
        for (int i = 0; i < nums.Length; i++)
            // tràn thì quay vòng thành số âm
            prefix[i + 1] = prefix[i] + nums[i];
        #endregion
        return prefix;
    }

    public static long[] Build(int[] nums)
    {
        #region overflow-right
        var prefix = new long[nums.Length + 1];
        for (int i = 0; i < nums.Length; i++)
            prefix[i + 1] = prefix[i] + nums[i];
        #endregion
        return prefix;
    }

    public static int CountWrong(int[] nums, int k)
    {
        #region empty-seen-wrong
        // thiếu [0] = 1
        var seen = new Dictionary<long, int>();
        #endregion
        long sum = 0;
        int count = 0;
        foreach (int x in nums)
        {
            sum += x;
            count += seen.GetValueOrDefault(sum - k);
            seen[sum] = seen.GetValueOrDefault(sum) + 1;
        }
        return count;
    }
}

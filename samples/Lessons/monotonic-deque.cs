#nullable disable
namespace Lessons;

public static class MonotonicDeque
{
    #region longest
    // đoạn dài nhất có max - min <= limit, với limit >= 0
    public static int LongestWithin(int[] nums, int limit)
    {
        var max = new LinkedList<int>(); // vị trí, giá trị giảm dần
        var min = new LinkedList<int>(); // vị trí, giá trị tăng dần
        int l = 0, best = 0; //# init
        for (int r = 0; r < nums.Length; r++)
        {
            while (max.Count > 0 && nums[max.Last.Value] <= nums[r])
                max.RemoveLast(); //# lose
            max.AddLast(r);
            while (min.Count > 0 && nums[min.Last.Value] >= nums[r])
                min.RemoveLast();
            min.AddLast(r); //# add

            while (nums[max.First.Value] - nums[min.First.Value] > limit)
            {
                if (max.First.Value == l) max.RemoveFirst(); //# expire
                if (min.First.Value == l) min.RemoveFirst();
                l++; //# shrink
            }
            best = Math.Max(best, r - l + 1); //# record
        }
        return best; //# done
    }
    #endregion
}

public static class MonotonicDequeMistakes
{
    public static bool ExpiredWrong(int[] nums, LinkedList<int> values, int l)
    {
        #region value-wrong
        // deque lưu giá trị: 5 này là số 5 nào?
        bool expired = values.First.Value == nums[l];
        #endregion
        return expired;
    }

    public static bool Expired(LinkedList<int> indexes, int l)
    {
        #region value-right
        // deque lưu vị trí: so là biết ngay
        bool expired = indexes.First.Value == l;
        #endregion
        return expired;
    }
}

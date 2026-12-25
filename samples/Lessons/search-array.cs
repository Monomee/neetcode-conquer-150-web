namespace Lessons;

public static class SearchArray
{
    #region lower-bound
    // vị trí đầu tiên có giá trị >= target
    public static int LowerBound(int[] nums, int target)
    {
        int l = 0, r = nums.Length; //# init
        while (l < r)
        {
            int mid = l + (r - l) / 2; //# mid
            if (nums[mid] >= target)
                r = mid; //# left
            else
                l = mid + 1; //# right
        }
        return l; //# done
    }
    #endregion

    #region first-last
    public static int[] FirstAndLast(int[] nums, int target)
    {
        int first = LowerBound(nums, target);
        if (first == nums.Length || nums[first] != target)
            return [-1, -1];

        // đầu của số kế tiếp, lùi lại một ô
        // (target là int.MaxValue thì + 1 bị tràn)
        int last = LowerBound(nums, target + 1) - 1;
        return [first, last];
    }
    #endregion
}

public static class SearchArrayMistakes
{
    /// <summary>Trả về false nếu chạy quá 100 vòng mà chưa xong.</summary>
    public static bool Stuck(int[] nums, int target)
    {
        int l = 0, r = nums.Length, rounds = 0;
        #region stuck-wrong
        while (l < r)
        {
            int mid = l + (r - l) / 2;
            if (nums[mid] >= target) r = mid;
            // l = 0, r = 1 thì mid = 0: l đứng yên
            else l = mid;
            #endregion
            if (++rounds > 100) return false;
        }
        return true;
    }

    public static int Moves(int[] nums, int target)
    {
        int l = 0, r = nums.Length;
        #region stuck-right
        while (l < r)
        {
            int mid = l + (r - l) / 2;
            if (nums[mid] >= target) r = mid;
            // mid đã bị loại nên bước qua nó
            else l = mid + 1;
        }
        #endregion
        return l;
    }

    public static int MidWrong(int l, int r)
    {
        #region mid-wrong
        // l + r vượt int.MaxValue thì thành số âm
        int mid = (l + r) / 2;
        #endregion
        return mid;
    }

    public static int MidRight(int l, int r)
    {
        #region mid-right
        // r - l không bao giờ tràn khi 0 <= l <= r
        int mid = l + (r - l) / 2;
        #endregion
        return mid;
    }

    public static int EndWrong(int[] nums, int target)
    {
        #region end-wrong
        // mọi số đều nhỏ hơn target thì đáp án
        // là nums.Length, nằm ngoài đoạn này
        int l = 0, r = nums.Length - 1;
        #endregion
        while (l < r)
        {
            int mid = l + (r - l) / 2;
            if (nums[mid] >= target) r = mid;
            else l = mid + 1;
        }
        return l;
    }

    public static int EndRight(int[] nums, int target)
    {
        #region end-right
        // đoạn [l, r] chứa mọi đáp án có thể,
        // kể cả chỗ ngay sau số cuối
        int l = 0, r = nums.Length;
        #endregion
        while (l < r)
        {
            int mid = l + (r - l) / 2;
            if (nums[mid] >= target) r = mid;
            else l = mid + 1;
        }
        return l;
    }
}

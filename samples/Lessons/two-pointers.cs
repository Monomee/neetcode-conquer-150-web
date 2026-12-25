namespace Lessons;

public static class TwoPointers
{
    #region squares
    public static int[] SortedSquares(int[] nums)
    {
        var result = new int[nums.Length];
        int l = 0, r = nums.Length - 1;
        int write = nums.Length - 1; //# init
        while (l <= r)
        {
            int left = nums[l] * nums[l];
            int right = nums[r] * nums[r];
            if (left > right) //# compare
            {
                result[write--] = left; //# take-left
                l++;
            }
            else
            {
                result[write--] = right; //# take-right
                r--;
            }
        }
        return result; //# done
    }
    #endregion

    #region unique
    public static int Unique(int[] nums)
    {
        if (nums.Length == 0)
            return 0; //# empty
        int write = 1; //# init
        for (int read = 1; read < nums.Length; read++)
        {
            if (nums[read] != nums[write - 1]) //# compare
            {
                nums[write] = nums[read]; //# keep
                write++;
            }
        }
        return write; //# done
    }
    #endregion
}

public static class TwoPointersMistakes
{
    public static int[] SquaresWrong(int[] nums)
    {
        var result = new int[nums.Length];
        int l = 0, r = nums.Length - 1, write = r;
        #region stop-early-wrong
        // dừng khi còn đúng một số chưa xét
        while (l < r)
        {
            int left = nums[l] * nums[l];
            int right = nums[r] * nums[r];
            result[write--] = Math.Max(left, right);
            if (left > right) l++;
            else r--;
        }
        #endregion
        return result;
    }

    public static int[] Squares(int[] nums)
    {
        var result = new int[nums.Length];
        int l = 0, r = nums.Length - 1, write = r;
        #region stop-early-right
        // l == r: số cuối cùng cũng phải xét
        while (l <= r)
        {
            int left = nums[l] * nums[l];
            int right = nums[r] * nums[r];
            result[write--] = Math.Max(left, right);
            if (left > right) l++;
            else r--;
        }
        #endregion
        return result;
    }

    public static int CountGroupsWrong(int[] nums)
    {
        int groups = 0;
        #region skip-wrong
        for (int i = 0; i < nums.Length; i++)
        {
            groups++;
            // nhóm cuối: i + 1 vượt ra ngoài mảng
            while (nums[i] == nums[i + 1])
                i++;
        }
        #endregion
        return groups;
    }

    public static int CountGroups(int[] nums)
    {
        int groups = 0;
        #region skip-right
        for (int i = 0; i < nums.Length; i++)
        {
            groups++;
            // hỏi còn phần tử không, rồi mới so
            while (i + 1 < nums.Length && nums[i] == nums[i + 1])
                i++;
        }
        #endregion
        return groups;
    }

    public static int UniqueWrong(int[] nums)
    {
        #region unsorted-wrong
        // 3, 1, 3: hai số 3 không đứng cạnh nhau
        int count = TwoPointers.Unique(nums);
        #endregion
        return count;
    }

    public static int UniqueRight(int[] nums)
    {
        #region unsorted-right
        // 1, 3, 3: số trùng đã dồn vào một chỗ
        Array.Sort(nums);
        int count = TwoPointers.Unique(nums);
        #endregion
        return count;
    }
}

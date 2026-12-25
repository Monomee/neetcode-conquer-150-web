namespace Lessons;

public static class Kadane
{
    #region turbulent
    // đoạn dài nhất mà các bước lên, xuống xen kẽ nhau
    public static int LongestTurbulent(int[] nums)
    {
        // đoạn kết thúc tại i, với bước cuối đi lên hoặc đi xuống
        int up = 1, down = 1, best = 1; //# start
        for (int i = 1; i < nums.Length; i++)
        {
            if (nums[i] > nums[i - 1])
                (up, down) = (down + 1, 1); // nối vào đoạn vừa đi xuống //# up
            else if (nums[i] < nums[i - 1])
                (up, down) = (1, up + 1); // nối vào đoạn vừa đi lên //# down
            else
                (up, down) = (1, 1); // bằng nhau: bắt đầu lại //# flat
            best = Math.Max(best, Math.Max(up, down));
        }
        return best; //# done
    }
    #endregion
}

public static class KadaneMistakes
{
    public static int RestartWrong(int[] nums)
    {
        int length = 1, best = 1, last = 0;
        for (int i = 1; i < nums.Length; i++)
        {
            int step = nums[i].CompareTo(nums[i - 1]);
            #region restart-wrong
            // bắt đầu lại từ i, bỏ phí cặp (i - 1, i)
            if (step != 0 && step == -last) length++;
            else length = 1;
            #endregion
            (last, best) = (step, Math.Max(best, length));
        }
        return best;
    }

    public static int RestartRight(int[] nums)
    {
        int length = 1, best = 1, last = 0;
        for (int i = 1; i < nums.Length; i++)
        {
            int step = nums[i].CompareTo(nums[i - 1]);
            #region restart-right
            // hai số khác nhau đã là một đoạn dài 2
            if (step != 0 && step == -last) length++;
            else length = step == 0 ? 1 : 2;
            #endregion
            (last, best) = (step, Math.Max(best, length));
        }
        return best;
    }
}

namespace Lessons;

public static class Sorting
{
    #region both
    #region merge-sort
    public static int[] MergeSort(int[] nums)
    {
        if (nums.Length <= 1) return nums;
        int mid = nums.Length / 2;
        int[] a = MergeSort(nums[..mid]);
        int[] b = MergeSort(nums[mid..]);

        var result = new int[nums.Length];
        int i = 0, j = 0;
        for (int k = 0; k < result.Length; k++)
        {
            // bằng nhau thì lấy bên trái, để giữ ổn định
            bool takeA = j == b.Length || (i < a.Length && a[i] <= b[j]);
            result[k] = takeA ? a[i++] : b[j++]; //# merge
        }
        return result;
    }
    #endregion

    #region quick-sort
    public static void QuickSort(int[] nums, int l, int r)
    {
        if (l >= r) return; //# one
        int p = Partition(nums, l, r);
        QuickSort(nums, l, p - 1);
        QuickSort(nums, p + 1, r);
    }

    // số nhỏ hơn pivot dồn về trái, trả về chỗ đứng của pivot
    private static int Partition(int[] nums, int l, int r)
    {
        int pick = Random.Shared.Next(l, r + 1);
        (nums[pick], nums[r]) = (nums[r], nums[pick]); //# pivot
        int p = l;
        for (int i = l; i < r; i++)
            if (nums[i] < nums[r]) //# compare
            {
                (nums[p], nums[i]) = (nums[i], nums[p]); //# swap
                p++;
            }
        (nums[p], nums[r]) = (nums[r], nums[p]); //# place
        return p;
    }
    #endregion
    #endregion

    #region sort-colors
    // mảng chỉ có 0, 1, 2
    public static void SortColors(int[] nums)
    {
        int low = 0, i = 0, high = nums.Length - 1; //# start
        while (i <= high)
        {
            if (nums[i] == 0)
            {
                (nums[i], nums[low]) = (nums[low], nums[i]); //# zero
                low++;
                i++;
            }
            else if (nums[i] == 2)
            {
                (nums[i], nums[high]) = (nums[high], nums[i]); //# two
                high--; // số vừa đổi về chưa xét, giữ nguyên i
            }
            else i++; //# one
        }
    } //# done
    #endregion
}

public record Player(string Name, int Score);

public static class SortingMistakes
{
    public static Player[] StableWrong(Player[] players)
    {
        #region stable-wrong
        // người bằng điểm có thể bị đảo thứ tự
        Array.Sort(players,
            (a, b) => b.Score.CompareTo(a.Score));
        #endregion
        return players;
    }

    public static Player[] StableRight(Player[] players)
    {
        #region stable-right
        // bằng điểm thì giữ nguyên thứ tự cũ
        players = players
            .OrderByDescending(p => p.Score).ToArray();
        #endregion
        return players;
    }

    public static int[] SkipWrong(int[] nums)
    {
        int low = 0, i = 0, high = nums.Length - 1;
        while (i <= high)
        {
            if (nums[i] == 0) { (nums[i], nums[low]) = (nums[low], nums[i]); low++; i++; }
            #region skip-wrong
            else if (nums[i] == 2)
            {
                (nums[i], nums[high]) = (nums[high], nums[i]);
                high--;
                i++; // bỏ qua số vừa đổi về
            }
            #endregion
            else i++;
        }
        return nums;
    }

    public static int[] SkipRight(int[] nums)
    {
        int low = 0, i = 0, high = nums.Length - 1;
        while (i <= high)
        {
            if (nums[i] == 0) { (nums[i], nums[low]) = (nums[low], nums[i]); low++; i++; }
            #region skip-right
            else if (nums[i] == 2)
            {
                (nums[i], nums[high]) = (nums[high], nums[i]);
                high--; // ở lại xét số vừa đổi về
            }
            #endregion
            else i++;
        }
        return nums;
    }
}

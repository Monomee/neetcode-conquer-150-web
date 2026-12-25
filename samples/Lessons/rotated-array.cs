namespace Lessons;

public static class RotatedArray
{
    #region peak
    // a tăng tới đỉnh rồi giảm, có ít nhất 3 số
    public static int PeakIndex(int[] a)
    {
        int l = 0, r = a.Length - 1; //# init
        while (l < r)
        {
            int mid = l + (r - l) / 2; //# mid
            if (a[mid] > a[mid + 1])
                r = mid; //# down
            else
                l = mid + 1; //# up
        }
        return l; //# done
    }
    #endregion
}

public static class RotatedArrayMistakes
{
    public static int SkipPeak(int[] a)
    {
        int l = 0, r = a.Length - 1;
        while (l < r)
        {
            int mid = l + (r - l) / 2;
            #region skip-wrong
            // mid có thể chính là đỉnh mà bị vứt
            if (a[mid] > a[mid + 1])
                r = mid - 1;
            else
                l = mid + 1;
            #endregion
        }
        return l;
    }

    public static int KeepPeak(int[] a)
    {
        int l = 0, r = a.Length - 1;
        while (l < r)
        {
            int mid = l + (r - l) / 2;
            #region skip-right
            // đang ở sườn xuống: mid còn là ứng viên
            if (a[mid] > a[mid + 1])
                r = mid;
            else
                l = mid + 1;
            #endregion
        }
        return l;
    }

    public static bool LeftSortedWrong(int[] a, int l, int mid)
    {
        #region equal-wrong
        // l == mid: một số duy nhất mà bảo là chưa xếp
        bool leftSorted = a[l] < a[mid];
        #endregion
        return leftSorted;
    }

    public static bool LeftSorted(int[] a, int l, int mid)
    {
        #region equal-right
        // một số đứng một mình thì luôn đã sắp xếp
        bool leftSorted = a[l] <= a[mid];
        #endregion
        return leftSorted;
    }
}

namespace Lessons;

public static class Intervals
{
    #region overlap
    // đoạn [start, end), chạm mép không tính là giao
    public static bool Overlap(int[] a, int[] b) =>
        a[0] < b[1] && b[0] < a[1];
    #endregion

    #region intersect
    // hai lịch rảnh, mỗi lịch đã xếp và không tự chồng nhau
    public static List<int[]> Intersect(int[][] a, int[][] b)
    {
        var result = new List<int[]>();
        int i = 0, j = 0; //# start
        while (i < a.Length && j < b.Length)
        {
            int start = Math.Max(a[i][0], b[j][0]);
            int end = Math.Min(a[i][1], b[j][1]); //# meet
            if (start < end) result.Add([start, end]); //# add
            if (a[i][1] < b[j][1]) i++; // đoạn hết trước thì bỏ //# next
            else j++;
        }
        return result; //# done
    }
    #endregion
}

public static class IntervalsMistakes
{
    public static bool OverlapWrong(int[] a, int[] b)
    {
        #region overlap-wrong
        // sót ca b bắt đầu trước a
        return a[0] <= b[0] && b[0] < a[1];
        #endregion
    }

    public static bool OverlapRight(int[] a, int[] b)
    {
        #region overlap-right
        // mỗi bên bắt đầu trước khi bên kia kết thúc
        return a[0] < b[1] && b[0] < a[1];
        #endregion
    }

    public static void SortWrong(int[][] arr)
    {
        #region sort-wrong
        // hai số xa nhau thì phép trừ tràn, đổi dấu
        Array.Sort(arr, (x, y) => x[0] - y[0]);
        #endregion
    }

    public static void SortRight(int[][] arr)
    {
        #region sort-right
        Array.Sort(arr, (x, y) => x[0].CompareTo(y[0]));
        #endregion
    }
}

namespace Lessons;

public static class Combinations
{
    #region combine
    // mọi cách chọn k số từ 1 tới n
    public static List<List<int>> Combine(int n, int k)
    {
        var result = new List<List<int>>();
        var path = new List<int>();

        void Pick(int start)
        {
            if (path.Count == k)
            {
                result.Add(new List<int>(path)); //# copy
                return;
            }
            int need = k - path.Count; // còn thiếu mấy số
            for (int i = start; i <= n - need + 1; i++) //# cut
            {
                path.Add(i); //# choose
                Pick(i + 1);
                path.RemoveAt(path.Count - 1); //# undo
            }
        }

        Pick(1);
        return result; //# done
    }
    #endregion
}

public static class CombinationsMistakes
{
    public static List<List<int>> StartWrong(int n, int k)
    {
        var result = new List<List<int>>();
        var path = new List<int>();
        void Pick(int start)
        {
            if (path.Count == k) { result.Add(new List<int>(path)); return; }
            #region start-wrong
            for (int i = start; i <= n; i++)
            {
                path.Add(i);
                Pick(start + 1); // phải đi tiếp từ sau i
                path.RemoveAt(path.Count - 1);
            }
            #endregion
        }
        Pick(1);
        return result;
    }

    public static List<List<int>> StartRight(int n, int k)
    {
        var result = new List<List<int>>();
        var path = new List<int>();
        void Pick(int start)
        {
            if (path.Count == k) { result.Add(new List<int>(path)); return; }
            #region start-right
            for (int i = start; i <= n; i++)
            {
                path.Add(i);
                Pick(i + 1); // chỉ xét số đứng sau i
                path.RemoveAt(path.Count - 1);
            }
            #endregion
        }
        Pick(1);
        return result;
    }
}

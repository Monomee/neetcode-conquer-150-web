namespace Lessons;

public static class HashUsage
{
    #region first-unique
    public static int FirstUniqueChar(string s)
    {
        var count = new Dictionary<char, int>(); //# init
        foreach (char c in s)
            count[c] = count.GetValueOrDefault(c) + 1; //# count

        for (int i = 0; i < s.Length; i++)
            if (count[s[i]] == 1) //# check
                return i; //# found

        return -1; //# none
    }
    #endregion

    #region intersection
    public static int[] Intersection(int[] a, int[] b)
    {
        var inA = new HashSet<int>(a);
        var result = new HashSet<int>();
        foreach (int x in b)
            if (inA.Contains(x))
                // có rồi thì Add bỏ qua, nên không trùng
                result.Add(x);
        return result.ToArray();
    }
    #endregion
}

public static class HashUsageMistakes
{
    public static bool VisitedWrong()
    {
        #region array-key-wrong
        var visited = new HashSet<int[]>();
        visited.Add([2, 3]);
        // false: hai mảng là hai object khác nhau
        bool seen = visited.Contains([2, 3]);
        #endregion
        return seen;
    }

    public static bool Visited()
    {
        #region array-key-right
        var visited = new HashSet<(int Row, int Col)>();
        visited.Add((2, 3));
        // true: tuple so từng giá trị
        bool seen = visited.Contains((2, 3));
        #endregion
        return seen;
    }

    public static Dictionary<string, int> CountWrong(string[] items)
    {
        #region missing-key-wrong
        var count = new Dictionary<string, int>();
        foreach (string item in items)
            // lần đầu gặp: KeyNotFoundException
            count[item]++;
        #endregion
        return count;
    }

    public static Dictionary<string, int> Count(string[] items)
    {
        #region missing-key-right
        var count = new Dictionary<string, int>();
        foreach (string item in items)
            count[item] = count.GetValueOrDefault(item) + 1;
        #endregion
        return count;
    }

    public static List<int> IntersectionSlow(int[] a, int[] b)
    {
        #region list-contains-wrong
        var result = new List<int>();
        foreach (int x in b)
            // mỗi Contains là một vòng lặp
            if (a.Contains(x) && !result.Contains(x))
                result.Add(x);
        #endregion
        return result;
    }
}

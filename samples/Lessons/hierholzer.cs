namespace Lessons;

public static class OneStroke
{
    #region start
    // đỉnh để đặt bút, không vẽ được một nét thì -1
    // (giả sử hình liền một mảnh)
    public static int FindStart(int n, (int a, int b)[] edges)
    {
        var degree = new int[n];
        foreach (var (a, b) in edges)
        {
            degree[a]++;
            degree[b]++;
        }
        int[] odd = Enumerable.Range(0, n)
            .Where(v => degree[v] % 2 == 1).ToArray();
        if (odd.Length == 0) return edges[0].a;
        return odd.Length == 2 ? odd[0] : -1;
    }
    #endregion

    #region draw
    // thứ tự các đỉnh để vẽ hết mọi cạnh, mỗi cạnh đúng một lần
    public static List<int> Draw(int n, (int a, int b)[] edges, int start)
    {
        var left = new Queue<int>[n]; // số thứ tự các cạnh ở mỗi đỉnh
        for (int v = 0; v < n; v++) left[v] = new Queue<int>();
        for (int e = 0; e < edges.Length; e++)
        {
            left[edges[e].a].Enqueue(e);
            left[edges[e].b].Enqueue(e);
        }
        var used = new bool[edges.Length];
        var path = new List<int>();
        Walk(start);
        path.Reverse(); // ghi từ cuối về đầu nên phải lật lại
        return path; //# done

        void Walk(int v)
        {
            while (left[v].TryDequeue(out int e)) //# enter
            {
                if (used[e]) continue; // đã vẽ từ đầu bên kia
                used[e] = true;
                Walk(edges[e].a == v ? edges[e].b : edges[e].a);
            }
            path.Add(v); // kẹt rồi mới ghi //# write
        }
    }
    #endregion
}

public static class OneStrokeMistakes
{
    private static List<int> Run(int n, (int a, int b)[] edges, int start, bool early)
    {
        var used = new bool[edges.Length];
        var path = new List<int>();
        if (early) WalkEarly(start); else { WalkLate(start); path.Reverse(); }
        return path;

        IEnumerable<int> Next(int v)
        {
            for (int e = 0; e < edges.Length; e++)
            {
                if (used[e] || (edges[e].a != v && edges[e].b != v)) continue;
                used[e] = true;
                yield return edges[e].a == v ? edges[e].b : edges[e].a;
            }
        }

        #region early-wrong
        // kẹt giữa chừng thì phần sau nối vào sai chỗ
        void WalkEarly(int v)
        {
            path.Add(v);
            foreach (int next in Next(v)) WalkEarly(next);
        }
        #endregion

        #region early-right
        // kẹt trước thì ghi trước, xong lật ngược lại
        void WalkLate(int v)
        {
            foreach (int next in Next(v)) WalkLate(next);
            path.Add(v);
        }
        #endregion
    }

    public static List<int> EarlyWrong(int n, (int a, int b)[] edges, int start) => Run(n, edges, start, true);
    public static List<int> EarlyRight(int n, (int a, int b)[] edges, int start) => Run(n, edges, start, false);
}

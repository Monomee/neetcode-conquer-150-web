namespace Lessons;

public static class BellmanFord
{
    #region bellman
    // khoảng cách từ start tới mọi đỉnh, có chu trình âm thì null
    public static int[]? Distances(
        int n, (int from, int to, int cost)[] edges, int start)
    {
        const int far = int.MaxValue / 2; // chưa tới được
        var dist = new int[n];
        Array.Fill(dist, far);
        dist[start] = 0; //# start

        for (int round = 1; round < n; round++) // n - 1 vòng
            foreach (var (from, to, cost) in edges)
                if (dist[from] < far && dist[from] + cost < dist[to])
                    dist[to] = dist[from] + cost; //# relax

        // vòng thứ n mà còn giảm được là có chu trình âm
        foreach (var (from, to, cost) in edges)
            if (dist[from] < far && dist[from] + cost < dist[to])
                return null; //# cycle
        return dist; //# done
    }
    #endregion
}

public static class BellmanFordMistakes
{
    public static int[] FarWrong(int n, (int from, int to, int cost)[] edges)
    {
        #region far-wrong
        // int.MaxValue + 5 tràn thành số âm, "gần" hơn cả đích
        var dist = new int[n];
        Array.Fill(dist, int.MaxValue);
        dist[0] = 0;
        foreach (var (from, to, cost) in edges)
            if (dist[from] + cost < dist[to])
                dist[to] = dist[from] + cost;
        #endregion
        return dist;
    }

    public static int[] FarRight(int n, (int from, int to, int cost)[] edges)
    {
        #region far-right
        // chưa tới được from thì không đi tiếp từ đó
        var dist = new int[n];
        Array.Fill(dist, int.MaxValue);
        dist[0] = 0;
        foreach (var (from, to, cost) in edges)
            if (dist[from] != int.MaxValue
                && dist[from] + cost < dist[to])
                dist[to] = dist[from] + cost;
        #endregion
        return dist;
    }
}

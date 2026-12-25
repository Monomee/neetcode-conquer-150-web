namespace Lessons;

public static class AdjacencyList
{
    #region build
    // đỉnh đánh số 0..n - 1, cạnh vô hướng
    public static List<int>[] Build(int n, int[][] edges)
    {
        var neighbors = new List<int>[n];
        for (int i = 0; i < n; i++) neighbors[i] = []; //# start
        foreach (int[] edge in edges)
        {
            neighbors[edge[0]].Add(edge[1]);
            neighbors[edge[1]].Add(edge[0]); // chiều ngược lại //# add
        }
        return neighbors; //# done
    }
    #endregion

    #region bfs
    public static bool HasPath(List<int>[] neighbors, int from, int to)
    {
        var visited = new bool[neighbors.Length];
        var queue = new Queue<int>([from]);
        visited[from] = true;
        while (queue.Count > 0)
        {
            int node = queue.Dequeue();
            if (node == to) return true;
            foreach (int next in neighbors[node])
            {
                if (visited[next]) continue;
                visited[next] = true; // đánh dấu ngay khi cho vào
                queue.Enqueue(next);
            }
        }
        return false;
    }
    #endregion

    #region dfs
    public static bool HasPathDfs(
        List<int>[] neighbors, int node, int to, bool[] visited)
    {
        if (node == to) return true;
        visited[node] = true;
        foreach (int next in neighbors[node])
            if (!visited[next]
                && HasPathDfs(neighbors, next, to, visited)) return true;
        return false;
    }
    #endregion
}

public static class AdjacencyListMistakes
{
    public static int MarkWrong(List<int>[] neighbors, int from)
    {
        int pushed = 1;
        var visited = new bool[neighbors.Length];
        var queue = new Queue<int>([from]);
        while (queue.Count > 0)
        {
            #region mark-wrong
            // đánh dấu lúc lấy ra: một đỉnh vào hàng đợi nhiều lần
            int node = queue.Dequeue();
            visited[node] = true;
            foreach (int next in neighbors[node])
                if (!visited[next]) queue.Enqueue(next);
            #endregion
            pushed += neighbors[node].Count(next => !visited[next]);
        }
        return pushed;
    }

    public static int MarkRight(List<int>[] neighbors, int from)
    {
        int pushed = 1;
        var visited = new bool[neighbors.Length];
        visited[from] = true;
        var queue = new Queue<int>([from]);
        while (queue.Count > 0)
        {
            int before = queue.Count;
            #region mark-right
            int node = queue.Dequeue();
            foreach (int next in neighbors[node])
            {
                if (visited[next]) continue;
                visited[next] = true; // lúc cho vào
                queue.Enqueue(next);
            }
            #endregion
            pushed += queue.Count - before + 1;
        }
        return pushed;
    }

    public static List<int>[] ShareWrong(int n)
    {
        #region share-wrong
        // mọi ô cùng trỏ vào một List
        var neighbors = new List<int>[n];
        Array.Fill(neighbors, new List<int>());
        #endregion
        return neighbors;
    }

    public static List<int>[] ShareRight(int n)
    {
        #region share-right
        // mỗi ô một List riêng
        var neighbors = new List<int>[n];
        for (int i = 0; i < n; i++) neighbors[i] = [];
        #endregion
        return neighbors;
    }
}

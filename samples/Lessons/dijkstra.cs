namespace Lessons;

public static class Dijkstra
{
    private static readonly int[] dr = [1, -1, 0, 0];
    private static readonly int[] dc = [0, 0, 1, -1];

    #region effort
    // sức của một đường là bước chênh độ cao LỚN NHẤT trên đường đó
    public static int MinimumEffort(int[][] heights)
    {
        int rows = heights.Length, cols = heights[0].Length;
        var best = new int[rows, cols];
        for (int i = 0; i < rows * cols; i++)
            best[i / cols, i % cols] = int.MaxValue;
        var heap = new PriorityQueue<(int r, int c), int>();
        best[0, 0] = 0;
        heap.Enqueue((0, 0), 0); //# start

        while (heap.TryDequeue(out var cell, out int effort))
        {
            var (r, c) = cell;
            if (r == rows - 1 && c == cols - 1) return effort; //# found
            if (effort > best[r, c]) continue; // bản cũ, bỏ qua //# stale
            for (int i = 0; i < 4; i++)
            {
                int row = r + dr[i], col = c + dc[i];
                if (row < 0 || row >= rows) continue;
                if (col < 0 || col >= cols) continue;
                int step = Math.Abs(heights[row][col] - heights[r][c]);
                int next = Math.Max(effort, step);
                if (next >= best[row, col]) continue;
                best[row, col] = next;
                heap.Enqueue((row, col), next); //# relax
            }
        }
        return 0;
    }
    #endregion
}

public static class DijkstraMistakes
{
    private static int[] Run(List<(int to, int cost)>[] roads, bool markEarly)
    {
        var dist = new int[roads.Length];
        Array.Fill(dist, int.MaxValue);
        dist[0] = 0;
        var visited = new bool[roads.Length];
        var heap = new PriorityQueue<int, int>();
        heap.Enqueue(0, 0);
        while (heap.TryDequeue(out int node, out int total))
        {
            if (total > dist[node]) continue;
            foreach (var (to, cost) in roads[node])
            {
                int next = total + cost;
                if (markEarly)
                {
                    #region mark-wrong
                    // chốt ngay lần chạm đầu, như BFS
                    if (visited[to]) continue;
                    visited[to] = true;
                    dist[to] = next;
                    heap.Enqueue(to, next);
                    #endregion
                }
                else
                {
                    #region mark-right
                    // còn rẻ hơn thì còn sửa
                    if (next >= dist[to]) continue;
                    dist[to] = next;
                    heap.Enqueue(to, next);
                    #endregion
                }
            }
        }
        return dist;
    }

    public static int[] MarkWrong(List<(int to, int cost)>[] roads) => Run(roads, true);
    public static int[] MarkRight(List<(int to, int cost)>[] roads) => Run(roads, false);
}

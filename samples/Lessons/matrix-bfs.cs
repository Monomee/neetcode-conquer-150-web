namespace Lessons;

public static class MatrixBfs
{
    private static readonly int[] dr = [1, -1, 0, 0];
    private static readonly int[] dc = [0, 0, 1, -1];

    #region shortest
    // số bước ít nhất từ góc trên trái tới góc dưới phải, 1 là tường
    public static int ShortestPath(int[][] grid)
    {
        int rows = grid.Length, cols = grid[0].Length;
        if (grid[0][0] == 1) return -1; //# blocked
        var visited = new bool[rows, cols];
        var queue = new Queue<(int r, int c)>([(0, 0)]);
        visited[0, 0] = true; //# start

        for (int steps = 0; queue.Count > 0; steps++)
        {
            for (int left = queue.Count; left > 0; left--) //# round
            {
                var (r, c) = queue.Dequeue();
                if (r == rows - 1 && c == cols - 1) return steps; //# found
                for (int i = 0; i < 4; i++)
                {
                    int row = r + dr[i], col = c + dc[i];
                    if (row < 0 || row >= rows) continue;
                    if (col < 0 || col >= cols) continue;
                    if (grid[row][col] == 1 || visited[row, col]) continue;
                    visited[row, col] = true;
                    queue.Enqueue((row, col));
                }
            }
        }
        return -1; //# none
    }
    #endregion

    #region nearest-zero
    // khoảng cách từ mỗi ô tới số 0 gần nhất
    public static int[][] NearestZero(int[][] grid)
    {
        int rows = grid.Length, cols = grid[0].Length;
        var distance = new int[rows][];
        var queue = new Queue<(int r, int c)>();
        for (int r = 0; r < rows; r++)
        {
            distance[r] = new int[cols];
            for (int c = 0; c < cols; c++)
                if (grid[r][c] == 0) queue.Enqueue((r, c)); // mọi nguồn
                else distance[r][c] = -1; // chưa tới
        }

        while (queue.Count > 0)
        {
            var (r, c) = queue.Dequeue();
            for (int i = 0; i < 4; i++)
            {
                int row = r + dr[i], col = c + dc[i];
                if (row < 0 || row >= rows) continue;
                if (col < 0 || col >= cols) continue;
                if (distance[row][col] != -1) continue;
                distance[row][col] = distance[r][c] + 1;
                queue.Enqueue((row, col));
            }
        }
        return distance;
    }
    #endregion
}

public static class MatrixBfsMistakes
{
    // loang trên một hàng dài n ô, bắt đầu từ ô 0
    private static void Spread(Queue<int> queue, bool[] visited)
    {
        int cell = queue.Dequeue();
        if (cell + 1 >= visited.Length || visited[cell + 1]) return;
        visited[cell + 1] = true;
        queue.Enqueue(cell + 1);
    }

    public static int RoundsWrong(int n)
    {
        var visited = new bool[n];
        visited[0] = true;
        var queue = new Queue<int>([0]);
        #region rounds-wrong
        int rounds = 0;
        while (queue.Count > 0)
        {
            for (int left = queue.Count; left > 0; left--)
                Spread(queue, visited);
            rounds++; // vòng cuối không lan được ô nào, vẫn bị đếm
        }
        #endregion
        return rounds;
    }

    public static int RoundsRight(int n)
    {
        var visited = new bool[n];
        visited[0] = true;
        var queue = new Queue<int>([0]);
        #region rounds-right
        int rounds = 0;
        while (queue.Count > 0)
        {
            for (int left = queue.Count; left > 0; left--)
                Spread(queue, visited);
            if (queue.Count > 0) rounds++; // có ô mới mới tính
        }
        #endregion
        return rounds;
    }
}

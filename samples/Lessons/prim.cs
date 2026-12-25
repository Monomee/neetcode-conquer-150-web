namespace Lessons;

public static class PrimLesson
{
    /// <summary>Khung chung của Dijkstra và Prim: chỉ khác con số đưa vào heap.</summary>
    private static int[] Grow(List<(int to, int cost)>[] cables, bool prim)
    {
        var paid = new int[cables.Length];
        var done = new bool[cables.Length];
        var heap = new PriorityQueue<int, int>([(0, 0)]);
        while (heap.TryDequeue(out int node, out int total))
        {
            if (done[node]) continue;
            done[node] = true;
            paid[node] = total;
            foreach (var (to, cost) in cables[node])
            {
                if (prim)
                {
                    #region prim-line
                    // Prim: chỉ giá của đoạn cáp này
                    heap.Enqueue(to, cost);
                    #endregion
                }
                else
                {
                    #region dijkstra-line
                    // Dijkstra: cả quãng đường từ đầu tới đây
                    heap.Enqueue(to, total + cost);
                    #endregion
                }
            }
        }
        return paid;
    }

    public static int TreeCost(List<(int to, int cost)>[] cables) => Grow(cables, true).Sum();
    public static int[] Distances(List<(int to, int cost)>[] cables) => Grow(cables, false);
}

namespace Lessons;

public static class KruskalLesson
{
    #region kruskal
    // tổng giá rẻ nhất để nối cả n đỉnh, không nối được thì -1
    public static int CheapestTree(int n, (int a, int b, int cost)[] edges)
    {
        Array.Sort(edges, (x, y) => x.cost.CompareTo(y.cost));
        var groups = new UnionFind(n);
        int total = 0; //# sort
        foreach (var (a, b, cost) in edges)
        {
            if (!groups.Union(a, b)) continue; // khép vòng: thừa //# skip
            total += cost; //# take
        }
        return groups.Groups == 1 ? total : -1; //# done
    }
    #endregion
}

public static class KruskalMistakes
{
    public static int ConnectedWrong(int n, (int a, int b, int cost)[] edges)
    {
        var groups = new UnionFind(n);
        int total = 0;
        foreach (var (a, b, cost) in edges.OrderBy(edge => edge.cost))
            if (groups.Union(a, b)) total += cost;
        #region connected-wrong
        // có đỉnh chưa nối được thì tổng này vô nghĩa
        return total;
        #endregion
    }

    public static int ConnectedRight(int n, (int a, int b, int cost)[] edges)
    {
        var groups = new UnionFind(n);
        int total = 0;
        foreach (var (a, b, cost) in edges.OrderBy(edge => edge.cost))
            if (groups.Union(a, b)) total += cost;
        #region connected-right
        // còn đúng một nhóm mới là nối xong
        return groups.Groups == 1 ? total : -1;
        #endregion
    }
}

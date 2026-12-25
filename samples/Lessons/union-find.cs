namespace Lessons;

#region union-find
public class UnionFind
{
    private readonly int[] parent;
    private readonly int[] size;
    public int Groups { get; private set; }

    public UnionFind(int n)
    {
        parent = Enumerable.Range(0, n).ToArray(); // ai cũng là gốc của mình
        size = Enumerable.Repeat(1, n).ToArray();
        Groups = n; //# start
    }

    public int Find(int x)
    {
        while (parent[x] != x)
        {
            parent[x] = parent[parent[x]]; // nén đường: nhảy lên ông //# compress
            x = parent[x];
        }
        return x;
    }

    // trả về false nếu hai bên đã cùng nhóm
    public bool Union(int a, int b)
    {
        a = Find(a);
        b = Find(b);
        if (a == b) return false; //# same
        if (size[a] < size[b]) (a, b) = (b, a);
        parent[b] = a; // nhóm nhỏ treo dưới nhóm lớn //# union
        size[a] += size[b];
        Groups--;
        return true;
    }
}
#endregion

public static class UnionFindLesson
{
    #region provinces
    // connected[i][j] = 1 nếu thành phố i và j nối trực tiếp
    public static int CountProvinces(int[][] connected)
    {
        var groups = new UnionFind(connected.Length);
        for (int i = 0; i < connected.Length; i++)
            for (int j = i + 1; j < connected.Length; j++)
                if (connected[i][j] == 1) groups.Union(i, j);
        return groups.Groups;
    }
    #endregion
}

public static class UnionFindMistakes
{
    private static int Find(int[] parent, int x) => parent[x] == x ? x : Find(parent, parent[x]);

    public static int[] RootWrong(int[] parent, int a, int b)
    {
        #region root-wrong
        // b rời nhóm cũ, bỏ lại mọi người trong đó
        parent[b] = a;
        #endregion
        return parent;
    }

    public static int[] RootRight(int[] parent, int a, int b)
    {
        #region root-right
        // nối gốc với gốc: cả hai nhóm đi cùng nhau
        parent[Find(parent, b)] = Find(parent, a);
        #endregion
        return parent;
    }

    public static bool TogetherWrong(int[] parent, int a, int b)
    {
        #region together-wrong
        // cha khác nhau vẫn có thể chung gốc
        return parent[a] == parent[b];
        #endregion
    }

    public static bool TogetherRight(int[] parent, int a, int b)
    {
        #region together-right
        return Find(parent, a) == Find(parent, b);
        #endregion
    }
}

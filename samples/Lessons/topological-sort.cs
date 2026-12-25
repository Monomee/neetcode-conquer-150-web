namespace Lessons;

public static class TopologicalSort
{
    #region safe
    // đỉnh an toàn: đi kiểu gì từ đó cũng có lúc dừng, không rơi vào vòng
    public static List<int> SafeNodes(int[][] next)
    {
        // 0: chưa thăm, 1: đang thăm, 2: an toàn
        var state = new int[next.Length];

        bool IsSafe(int node)
        {
            if (state[node] != 0) return state[node] == 2; //# known
            state[node] = 1; //# enter
            foreach (int to in next[node])
                if (!IsSafe(to)) return false; // giữ nguyên 1 //# stuck
            state[node] = 2; //# safe
            return true;
        }

        var result = new List<int>();
        for (int node = 0; node < next.Length; node++)
            if (IsSafe(node)) result.Add(node);
        return result; //# done
    }
    #endregion
}

public static class TopologicalSortMistakes
{
    public static bool CycleWrong(int[][] next)
    {
        var seen = new bool[next.Length];
        bool Visit(int node)
        {
            #region state-wrong
            // hai đường gặp nhau cũng bị coi là vòng
            if (seen[node]) return true;
            seen[node] = true;
            #endregion
            foreach (int to in next[node])
                if (Visit(to)) return true;
            return false;
        }
        return Enumerable.Range(0, next.Length).Any(node => !seen[node] && Visit(node));
    }

    public static bool CycleRight(int[][] next)
    {
        var state = new int[next.Length];
        bool Visit(int node)
        {
            #region state-right
            // 1 là đang thăm: có vòng. 2 là đã xong: bỏ qua
            if (state[node] != 0) return state[node] == 1;
            state[node] = 1;
            #endregion
            foreach (int to in next[node])
                if (Visit(to)) return true;
            state[node] = 2;
            return false;
        }
        return Enumerable.Range(0, next.Length).Any(node => state[node] == 0 && Visit(node));
    }
}

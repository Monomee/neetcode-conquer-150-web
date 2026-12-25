namespace Lessons;

public static class IntroToGraphs
{
    #region judge
    // người được mọi người khác tin mà không tin ai, không có thì -1
    public static int FindJudge(int n, int[][] trust)
    {
        var score = new int[n + 1]; // đánh số từ 1 //# start
        foreach (int[] edge in trust)
        {
            score[edge[0]]--; // đã tin ai đó thì mất điểm
            score[edge[1]]++; //# count
        }
        for (int person = 1; person <= n; person++)
            if (score[person] == n - 1) return person; //# found
        return -1; //# none
    }
    #endregion

    #region degree
    // bậc của mỗi đỉnh trong đồ thị vô hướng
    public static int[] Degrees(int n, int[][] edges)
    {
        var degree = new int[n];
        foreach (int[] edge in edges)
        {
            degree[edge[0]]++;
            degree[edge[1]]++; // cạnh có hai đầu, cộng cả hai
        }
        return degree;
    }
    #endregion
}

public static class IntroToGraphsMistakes
{
    public static int[] SizeWrong(int n, int[][] trust)
    {
        #region size-wrong
        // người đánh số 1..n thì score[n] ở ngoài mảng
        var score = new int[n];
        foreach (int[] edge in trust) score[edge[1]]++;
        #endregion
        return score;
    }

    public static int[] SizeRight(int n, int[][] trust)
    {
        #region size-right
        // thêm một ô, bỏ trống ô 0
        var score = new int[n + 1];
        foreach (int[] edge in trust) score[edge[1]]++;
        #endregion
        return score;
    }
}

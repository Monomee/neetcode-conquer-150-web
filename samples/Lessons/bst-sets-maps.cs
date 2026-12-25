namespace Lessons;

public static class BstSetsMaps
{
    #region closest
    // số trong tập gần x nhất, tập không rỗng
    public static int Closest(SortedSet<int> set, int x)
    {
        if (x <= set.Min) return set.Min; //# low
        if (x >= set.Max) return set.Max; //# high
        int below = set.GetViewBetween(set.Min, x).Max; //# below
        int above = set.GetViewBetween(x, set.Max).Min; //# above
        return x - below <= above - x ? below : above; //# pick
    }
    #endregion
}

#region leaderboard
public class Leaderboard
{
    private readonly Dictionary<string, int> scores = new();
    private readonly SortedSet<(int score, string name)> board = new();

    public void Add(string name, int points)
    {
        scores.TryGetValue(name, out int old);
        board.Remove((old, name)); // gỡ khỏi chỗ cũ
        scores[name] = old + points;
        board.Add((old + points, name)); // cắm vào chỗ mới
    }

    public List<string> Top(int k) =>
        board.Reverse().Take(k).Select(x => x.name).ToList();
}
#endregion

public static class BstSetsMapsMistakes
{
    public static int EmptyWrong(SortedSet<int> set, int x)
    {
        #region empty-wrong
        // không có số nào thì Max vẫn trả về 0
        return set.GetViewBetween(int.MinValue, x).Max;
        #endregion
    }

    public static int? EmptyRight(SortedSet<int> set, int x)
    {
        #region empty-right
        var view = set.GetViewBetween(int.MinValue, x);
        return view.Any() ? view.Max : null;
        #endregion
    }

    public static int TiesWrong((int score, string name)[] players)
    {
        #region ties-wrong
        // so điểm thôi: bằng điểm bị coi là một
        var board = new SortedSet<(int score, string name)>(
            Comparer<(int score, string name)>.Create(
                (a, b) => a.score.CompareTo(b.score)));
        #endregion
        foreach (var player in players) board.Add(player);
        return board.Count;
    }

    public static int TiesRight((int score, string name)[] players)
    {
        #region ties-right
        // tuple so score trước, bằng nhau thì so name
        var board = new SortedSet<(int score, string name)>();
        #endregion
        foreach (var player in players) board.Add(player);
        return board.Count;
    }
}

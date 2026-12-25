using System.Text;

namespace Lessons;

public static class CSharpCollections
{
    #region count-list
    public static List<(char Letter, int Times)> CountWithList(string s)
    {
        var count = new List<(char Letter, int Times)>();
        foreach (char c in s)
        {
            // dò từng mục trong danh sách
            int i = count.FindIndex(item => item.Letter == c);
            if (i < 0)
                count.Add((c, 1));
            else
                count[i] = (c, count[i].Times + 1);
        }
        return count;
    }
    #endregion

    #region count-dictionary
    public static Dictionary<char, int> CountWithDictionary(string s)
    {
        var count = new Dictionary<char, int>();
        foreach (char c in s)
            count[c] = count.GetValueOrDefault(c) + 1;
        return count;
    }
    #endregion

    #region count-array
    public static int[] CountWithArray(string s)
    {
        // ô 0 là 'a', ô 25 là 'z'
        int[] count = new int[26];
        foreach (char c in s)
            count[c - 'a']++;
        return count;
    }
    #endregion

    #region sort-tuple
    public static (string Name, int Score)[] Rank(
        (string Name, int Score)[] players)
    {
        // điểm cao đứng trước, bằng điểm thì xếp theo tên
        Array.Sort(players, (a, b) =>
            a.Score != b.Score
                ? b.Score.CompareTo(a.Score)
                : string.CompareOrdinal(a.Name, b.Name));
        return players;
    }
    #endregion
}

public static class CSharpCollectionsMistakes
{
    public static string BiggestWrong((string Name, int Power)[] enemies)
    {
        #region min-heap-wrong
        var queue = new PriorityQueue<string, int>();
        foreach (var enemy in enemies)
            queue.Enqueue(enemy.Name, enemy.Power);
        // ra con YẾU nhất
        string target = queue.Dequeue();
        #endregion
        return target;
    }

    public static string Biggest((string Name, int Power)[] enemies)
    {
        #region min-heap-right
        // so ngược lại: số lớn được coi là đứng trước
        var highFirst = Comparer<int>.Create(
            (a, b) => b.CompareTo(a));
        var queue = new PriorityQueue<string, int>(highFirst);
        foreach (var enemy in enemies)
            queue.Enqueue(enemy.Name, enemy.Power);
        string target = queue.Dequeue();
        #endregion
        return target;
    }

    public static int[] SortWrong(int[] nums)
    {
        #region compare-wrong
        // 2 tỷ - (-2 tỷ) tràn thành số âm
        Array.Sort(nums, (a, b) => a - b);
        #endregion
        return nums;
    }

    public static int[] Sort(int[] nums)
    {
        #region compare-right
        // chỉ so sánh, không trừ
        Array.Sort(nums, (a, b) => a.CompareTo(b));
        #endregion
        return nums;
    }

    public static string JoinWrong(string[] words)
    {
        #region string-wrong
        string text = "";
        foreach (string word in words)
            // mỗi lần chép lại toàn bộ text
            text += word;
        #endregion
        return text;
    }

    public static string Join(string[] words)
    {
        #region string-right
        var builder = new StringBuilder();
        foreach (string word in words)
            builder.Append(word);
        string text = builder.ToString();
        #endregion
        return text;
    }

    public static int PriceTwice(Dictionary<string, int> prices, string item)
    {
        #region lookup-twice
        int price = -1;
        if (prices.ContainsKey(item))
            price = prices[item];
        #endregion
        return price;
    }

    public static int PriceOnce(Dictionary<string, int> prices, string item)
    {
        #region lookup-once
        if (!prices.TryGetValue(item, out int price))
            price = -1;
        #endregion
        return price;
    }
}

using Lessons;

namespace Tests;

public class TwoStringsTests
{
    private static HashSet<string> Parts(string s)
    {
        var result = new HashSet<string>();
        for (int mask = 0; mask < 1 << s.Length; mask++)
            result.Add(string.Concat(s.Where((_, i) => (mask >> i & 1) == 1)));
        return result;
    }

    [Fact]
    public void Khop_cach_thu_moi_day_con()
    {
        var random = new Random(1);
        for (int round = 0; round < 300; round++)
        {
            string Word() => string.Concat(Enumerable.Range(0, random.Next(0, 8)).Select(_ => "abc"[random.Next(3)]));
            string s = Word(), t = Word();
            int common = Parts(s).Intersect(Parts(t)).Max(part => part.Length);
            int expected = s.Length + t.Length - 2 * common;
            Assert.Equal(expected, TwoStrings.MinDeletions(s, t));
            Assert.Equal(expected, TwoStringsMistakes.IndexRight(s, t));
        }
        Assert.Throws<IndexOutOfRangeException>(() => TwoStringsMistakes.IndexWrong("ab", "ab"));
        Assert.Equal(2, TwoStringsMistakes.IndexRight("a", "b"));
        Assert.Equal(1, TwoStringsMistakes.BorderWrong("a", "b"));
    }
}

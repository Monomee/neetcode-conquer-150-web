using Lessons;

namespace Tests;

public class IntervalsTests
{
    private static int[][] Schedule(Random random)
    {
        var result = new List<int[]>();
        for (int at = random.Next(3); at < 14; at += 1 + random.Next(3))
        {
            int end = at + 1 + random.Next(4);
            result.Add([at, end]);
            at = end;
        }
        return [.. result];
    }

    [Fact]
    public void Giao_khop_cach_danh_dau_tung_gio()
    {
        var random = new Random(1);
        bool everWrong = false;
        for (int round = 0; round < 500; round++)
        {
            int[][] a = Schedule(random), b = Schedule(random);
            HashSet<int> Hours(IEnumerable<int[]> spans) => [.. spans.SelectMany(s => Enumerable.Range(s[0], s[1] - s[0]))];
            var expected = Hours(a).Intersect(Hours(b)).Order();
            var actual = Intervals.Intersect(a, b);
            Assert.Equal(expected, actual.SelectMany(s => Enumerable.Range(s[0], s[1] - s[0])));

            foreach (int[] x in a)
                foreach (int[] y in b)
                {
                    bool meet = Hours([x]).Overlaps(Hours([y]));
                    Assert.Equal(meet, Intervals.Overlap(x, y));
                    Assert.Equal(meet, IntervalsMistakes.OverlapRight(x, y));
                    everWrong |= meet != IntervalsMistakes.OverlapWrong(x, y);
                }
        }
        Assert.True(everWrong);
    }

    [Fact]
    public void Tru_hai_so_xa_nhau_thi_tran()
    {
        int[][] wrong = [[int.MaxValue, 0], [-5, 0]], right = [[int.MaxValue, 0], [-5, 0]];
        IntervalsMistakes.SortWrong(wrong);
        IntervalsMistakes.SortRight(right);
        Assert.Equal(int.MaxValue, wrong[0][0]);
        Assert.Equal(-5, right[0][0]);
    }
}

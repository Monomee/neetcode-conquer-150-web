using Lessons;

namespace Tests;

public class BstSetsMapsTests
{
    [Fact]
    public void Gan_nhat_khop_cach_do_het()
    {
        var random = new Random(1);
        for (int round = 0; round < 1000; round++)
        {
            var set = new SortedSet<int>(Enumerable.Range(0, 1 + random.Next(8)).Select(_ => random.Next(-20, 20)));
            int x = random.Next(-25, 25);
            int expected = set.MinBy(y => (Math.Abs(y - x), y));
            Assert.Equal(expected, BstSetsMaps.Closest(set, x));
        }
    }

    [Fact]
    public void Bang_diem_luon_dung_thu_tu()
    {
        var random = new Random(1);
        var board = new Leaderboard();
        var scores = "abcdefgh".ToDictionary(c => c.ToString(), _ => 0);
        for (int step = 0; step < 300; step++)
        {
            string name = ((char)('a' + random.Next(8))).ToString();
            int points = random.Next(1, 5);
            scores[name] += points;
            board.Add(name, points);
            var expected = scores.Where(x => x.Value > 0).OrderByDescending(x => x.Value).ThenByDescending(x => x.Key);
            Assert.Equal(expected.Take(3).Select(x => x.Key), board.Top(3));
        }
    }

    [Fact]
    public void Cac_loi_hay_gap()
    {
        Assert.Equal(0, BstSetsMapsMistakes.EmptyWrong([5, 9], 3));
        Assert.Null(BstSetsMapsMistakes.EmptyRight([5, 9], 3));
        Assert.Equal(5, BstSetsMapsMistakes.EmptyRight([5, 9], 7));
        Assert.Equal(1, BstSetsMapsMistakes.TiesWrong([(10, "An"), (10, "Bình")]));
        Assert.Equal(2, BstSetsMapsMistakes.TiesRight([(10, "An"), (10, "Bình")]));
        Assert.Throws<ArgumentException>(() => new SortedSet<int>([1, 2]).GetViewBetween(5, 3));
    }
}

using Lessons;

namespace Tests;

public class GreedyTests
{
    private static int Most(int[] needs, int at, List<int> cookies)
    {
        if (at == needs.Length) return 0;
        int best = Most(needs, at + 1, cookies);
        foreach (int cookie in cookies.Where(c => c >= needs[at]).ToList())
        {
            var rest = cookies.ToList();
            rest.Remove(cookie);
            best = Math.Max(best, 1 + Most(needs, at + 1, rest));
        }
        return best;
    }

    private static bool AnyWay(int[] bills, int at, int fives, int tens)
    {
        if (fives < 0 || tens < 0) return false;
        if (at == bills.Length) return true;
        return bills[at] switch
        {
            5 => AnyWay(bills, at + 1, fives + 1, tens),
            10 => AnyWay(bills, at + 1, fives - 1, tens + 1),
            _ => AnyWay(bills, at + 1, fives - 3, tens) || AnyWay(bills, at + 1, fives - 1, tens - 1),
        };
    }

    [Fact]
    public void Khop_cach_thu_het()
    {
        var random = new Random(1);
        bool cookiesWrong = false, changeWrong = false;
        for (int round = 0; round < 500; round++)
        {
            int[] needs = [.. Enumerable.Range(0, random.Next(5)).Select(_ => random.Next(1, 6))];
            int[] cookies = [.. Enumerable.Range(0, random.Next(5)).Select(_ => random.Next(1, 6))];
            int expected = Most(needs, 0, [.. cookies]);
            cookiesWrong |= expected != GreedyMistakes.UnsortedWrong([.. needs], [.. cookies]);
            Assert.Equal(expected, GreedyMistakes.UnsortedRight([.. needs], [.. cookies]));
            Assert.Equal(expected, Greedy.FeedChildren(needs, cookies));

            int[] bills = [.. Enumerable.Range(0, random.Next(9)).Select(_ => new[] { 5, 5, 10, 20 }[random.Next(4)])];
            bool ok = AnyWay(bills, 0, 0, 0);
            Assert.Equal(ok, Greedy.CanGiveChange(bills));
            Assert.Equal(ok, GreedyMistakes.ChangeRight(bills));
            changeWrong |= ok != GreedyMistakes.ChangeWrong(bills);
        }
        Assert.True(cookiesWrong);
        Assert.False(GreedyMistakes.ChangeWrong([5, 5, 5, 5, 10, 20, 10]));
        Assert.True(Greedy.CanGiveChange([5, 5, 5, 5, 10, 20, 10]));
    }
}

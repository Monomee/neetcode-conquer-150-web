using Lessons;

namespace Tests;

public class StateMachineTests
{
    private static int Try(int[] prices, int fee, int day, int bought)
    {
        if (day == prices.Length) return bought < 0 ? 0 : -9999;
        int best = Try(prices, fee, day + 1, bought);
        return Math.Max(best, bought < 0
            ? Try(prices, fee, day + 1, prices[day])
            : prices[day] - bought - fee + Try(prices, fee, day + 1, -1));
    }

    [Fact]
    public void Khop_cach_thu_het()
    {
        var random = new Random(1);
        for (int round = 0; round < 300; round++)
        {
            int[] prices = [.. Enumerable.Range(0, random.Next(1, 9)).Select(_ => random.Next(1, 20))];
            int fee = random.Next(5);
            int expected = Try(prices, fee, 0, -1);
            Assert.Equal(expected, StateMachine.MaxProfit(prices, fee));
            Assert.Equal(expected, StateMachineMistakes.MinRight(prices, fee));
        }
        Assert.Equal(0, StateMachine.MaxProfit([9, 5], 0));
        Assert.Equal(9, StateMachineMistakes.StartWrong([9, 5], 0));
        Assert.True(StateMachineMistakes.MinWrong([1, 5], 2) > 1_000_000);
    }
}

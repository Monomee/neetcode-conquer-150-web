using Lessons;

namespace Tests;

public class Knapsack01Tests
{
    [Fact]
    public void Khop_cach_thu_moi_tap_con()
    {
        var random = new Random(1);
        bool everWrong = false;
        for (int round = 0; round < 500; round++)
        {
            int n = random.Next(0, 7), capacity = random.Next(0, 12);
            int[] weights = [.. Enumerable.Range(0, n).Select(_ => random.Next(1, 6))];
            int[] values = [.. Enumerable.Range(0, n).Select(_ => random.Next(1, 10))];
            int expected = Enumerable.Range(0, 1 << n)
                .Select(mask => Enumerable.Range(0, n).Where(i => (mask >> i & 1) == 1).ToArray())
                .Where(pick => pick.Sum(i => weights[i]) <= capacity)
                .Max(pick => pick.Sum(i => values[i]));
            Assert.Equal(expected, Knapsack01.Table(weights, values, capacity));
            Assert.Equal(expected, Knapsack01.OneRow(weights, values, capacity));
            Assert.Equal(expected, Knapsack01Mistakes.DirectionRight(weights, values, capacity));
            everWrong |= Knapsack01Mistakes.DirectionWrong(weights, values, capacity) != expected;
        }
        Assert.True(everWrong);
        Assert.Equal(9, Knapsack01Mistakes.DirectionWrong([2], [3], 6)); // lấy món đó ba lần
    }
}

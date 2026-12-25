using Lessons;

namespace Tests;

public class RecursionTests
{
    [Fact]
    public void Tong_mang_va_fibonacci()
    {
        var random = new Random(1);
        for (int round = 0; round < 200; round++)
        {
            int[] nums = Enumerable.Range(0, random.Next(9)).Select(_ => random.Next(-9, 10)).ToArray();
            Assert.Equal(nums.Sum(), Recursion.Sum(nums, 0));
            Assert.Equal(nums.Sum(), RecursionMistakes.SumRight(nums, 0));
        }
        var (a, b) = (0, 1);
        for (int n = 0; n < 25; n++)
        {
            Assert.Equal(a, Recursion.Fib(n));
            (a, b) = (b, a + b);
        }
    }

    [Fact]
    public void Thap_Ha_Noi_dung_luat()
    {
        for (int n = 0; n < 8; n++)
        {
            var moves = new List<string>();
            Recursion.Hanoi(n, 'A', 'C', 'B', moves);
            Assert.Equal((1 << n) - 1, moves.Count);
            var pegs = "ABC".ToDictionary(name => name, _ => new Stack<int>());
            for (int disk = n; disk > 0; disk--) pegs['A'].Push(disk);
            foreach (string move in moves)
            {
                int disk = pegs[move[0]].Pop();
                Assert.True(!pegs[move[^1]].TryPeek(out int top) || top > disk);
                pegs[move[^1]].Push(disk);
            }
            Assert.Equal(n, pegs['C'].Count);
        }
    }

    [Fact]
    public void Truoc_va_sau_loi_goi_con()
    {
        List<int> before = [], after = [];
        Recursion.Before(3, before);
        Recursion.After(3, after);
        Assert.Equal([3, 2, 1], before);
        Assert.Equal([1, 2, 3], after);
    }

    [Fact]
    public void Cac_loi_hay_gap()
    {
        Assert.Throws<InsufficientExecutionStackException>(() => RecursionMistakes.StepsWrong(3));
        Assert.Equal(2, RecursionMistakes.Steps(3));
        Assert.Equal(3, RecursionMistakes.SumWrong([3, 1, 4], 0));
    }
}

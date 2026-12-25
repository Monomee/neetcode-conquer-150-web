using Lessons;

namespace Tests;

public class KadaneTests
{
    private static bool Turbulent(int[] a)
    {
        for (int i = 1; i < a.Length; i++)
        {
            if (a[i] == a[i - 1]) return false;
            if (i > 1 && (a[i] > a[i - 1]) == (a[i - 1] > a[i - 2])) return false;
        }
        return true;
    }

    [Fact]
    public void Khop_cach_thu_moi_doan()
    {
        var random = new Random(1);
        bool everWrong = false;
        for (int round = 0; round < 1000; round++)
        {
            int[] nums = [.. Enumerable.Range(0, random.Next(1, 10)).Select(_ => random.Next(-3, 4))];
            int expected = (from l in Enumerable.Range(0, nums.Length)
                            from r in Enumerable.Range(l, nums.Length - l)
                            where Turbulent(nums[l..(r + 1)])
                            select r - l + 1).Max();
            Assert.Equal(expected, Kadane.LongestTurbulent(nums));
            Assert.Equal(expected, KadaneMistakes.RestartRight(nums));
            everWrong |= expected != KadaneMistakes.RestartWrong(nums);
        }
        Assert.True(everWrong);
        Assert.Equal(1, KadaneMistakes.RestartWrong([1, 2]));
    }
}

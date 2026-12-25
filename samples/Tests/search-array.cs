using Lessons;

namespace Tests;

public class SearchArrayTests
{
    [Fact]
    public void Khop_cach_duyet_lan_luot()
    {
        var random = new Random(1);
        for (int round = 0; round < 1000; round++)
        {
            int[] nums = Enumerable.Range(0, random.Next(12)).Select(_ => random.Next(8)).Order().ToArray();
            int target = random.Next(-1, 10);
            int expected = nums.Count(x => x < target);
            Assert.Equal(expected, SearchArray.LowerBound(nums, target));
            Assert.Equal(expected, SearchArrayMistakes.Moves(nums, target));
            Assert.Equal(expected, SearchArrayMistakes.EndRight(nums, target));
            Assert.Equal(
                [Array.IndexOf(nums, target), Array.LastIndexOf(nums, target)],
                SearchArray.FirstAndLast(nums, target));
        }
    }

    [Fact]
    public void Cac_loi_hay_gap()
    {
        Assert.False(SearchArrayMistakes.Stuck([1], 5));
        Assert.True(SearchArrayMistakes.MidWrong(2_000_000_000, 2_000_000_010) < 0);
        Assert.Equal(2_000_000_005, SearchArrayMistakes.MidRight(2_000_000_000, 2_000_000_010));
        Assert.Equal(2, SearchArrayMistakes.EndWrong([1, 2, 3], 9));
        Assert.Equal(3, SearchArrayMistakes.EndRight([1, 2, 3], 9));
    }
}

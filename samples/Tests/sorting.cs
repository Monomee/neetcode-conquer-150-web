using Lessons;

namespace Tests;

public class SortingTests
{
    [Fact]
    public void Khop_Array_Sort()
    {
        var random = new Random(1);
        for (int round = 0; round < 1000; round++)
        {
            int[] nums = Enumerable.Range(0, random.Next(20)).Select(_ => random.Next(-20, 20)).ToArray();
            Assert.Equal(nums.Order(), Sorting.MergeSort(nums));
            int[] quick = [.. nums];
            Sorting.QuickSort(quick, 0, quick.Length - 1);
            Assert.Equal(nums.Order(), quick);

            int[] colors = nums.Select(x => Math.Abs(x) % 3).ToArray();
            int[] flags = [.. colors];
            Sorting.SortColors(flags);
            Assert.Equal(colors.Order(), flags);
            Assert.Equal(colors.Order(), SortingMistakes.SkipRight([.. colors]));
        }
    }

    [Fact]
    public void Cac_loi_hay_gap()
    {
        Player[] players = Enumerable.Range(0, 100).Select(i => new Player($"{i:D3}", i % 3)).ToArray();
        string[] Names(Player[] sorted) => sorted.Where(p => p.Score == 0).Select(p => p.Name).ToArray();
        string[] before = Names(players);
        Assert.Equal(before, Names(SortingMistakes.StableRight([.. players])));
        Assert.NotEqual(before, Names(SortingMistakes.StableWrong([.. players])));

        Assert.NotEqual([0, 1, 2], SortingMistakes.SkipWrong([1, 2, 0]));
    }
}

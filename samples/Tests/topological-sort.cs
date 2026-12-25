using Lessons;

namespace Tests;

public class TopologicalSortTests
{
    [Fact]
    public void Dinh_an_toan_khop_cach_go_dan_dinh_cut()
    {
        var random = new Random(1);
        for (int round = 0; round < 500; round++)
        {
            int n = random.Next(1, 7);
            int[][] next = Enumerable.Range(0, n)
                .Select(_ => Enumerable.Range(0, n).Where(_ => random.Next(4) == 0).ToArray()).ToArray();
            var safe = new HashSet<int>();
            while (Enumerable.Range(0, n).Any(node => !safe.Contains(node) && next[node].All(safe.Contains)))
                safe.UnionWith(Enumerable.Range(0, n).Where(node => next[node].All(safe.Contains)).ToList());
            Assert.Equal(safe.Order(), TopologicalSort.SafeNodes(next));
            Assert.Equal(safe.Count < n, TopologicalSortMistakes.CycleRight(next));
        }
    }

    [Fact]
    public void Hai_duong_gap_nhau_khong_phai_vong()
    {
        int[][] diamond = [[1, 2], [3], [3], []];
        Assert.True(TopologicalSortMistakes.CycleWrong(diamond));
        Assert.False(TopologicalSortMistakes.CycleRight(diamond));
    }
}

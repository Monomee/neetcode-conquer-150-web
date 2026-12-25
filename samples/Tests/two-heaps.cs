using Lessons;

namespace Tests;

public class TwoHeapsTests
{
    private static int Best(int k, int w, List<(int capital, int profit)> projects)
    {
        int best = w;
        if (k == 0) return best;
        for (int i = 0; i < projects.Count; i++)
            if (projects[i].capital <= w)
                best = Math.Max(best, Best(k - 1, w + projects[i].profit, [.. projects.Where((_, at) => at != i)]));
        return best;
    }

    [Fact]
    public void Khop_cach_thu_moi_thu_tu()
    {
        var random = new Random(1);
        for (int round = 0; round < 300; round++)
        {
            var projects = Enumerable.Range(0, random.Next(6)).Select(_ => (random.Next(6), random.Next(5))).ToArray();
            int k = random.Next(4), w = random.Next(4);
            Assert.Equal(Best(k, w, [.. projects]), TwoHeaps.MaxCapital(k, w, projects));
        }
        Assert.Equal(4, TwoHeaps.MaxCapital(2, 0, [(0, 1), (1, 2), (1, 3)]));
    }

    [Fact]
    public void Heap_rong()
    {
        Assert.Throws<InvalidOperationException>(() => TwoHeapsMistakes.PeekWrong([]));
        Assert.Empty(TwoHeapsMistakes.PeekRight([]));
        Assert.Equal([12], TwoHeapsMistakes.PeekRight([12, 15]));
    }
}

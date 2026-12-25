using Lessons;

namespace Tests;

public class HeapPushPopTests
{
    [Fact]
    public void MinHeap_khop_PriorityQueue()
    {
        var random = new Random(1);
        var mine = new MinHeap();
        var expected = new PriorityQueue<int, int>();
        for (int step = 0; step < 5000; step++)
        {
            if (expected.Count == 0 || random.Next(5) < 3)
            {
                int x = random.Next(50);
                mine.Push(x);
                expected.Enqueue(x, x);
            }
            else Assert.Equal(expected.Dequeue(), mine.Pop());
            Assert.Equal(expected.Count, mine.Count);
            if (mine.Count > 0) Assert.Equal(expected.Peek(), mine.Peek());
        }
    }

    // thử mọi cách chọn hai đoạn để nối
    private static int Best(List<int> ropes)
    {
        if (ropes.Count <= 1) return 0;
        int best = int.MaxValue;
        for (int i = 0; i < ropes.Count; i++)
            for (int j = i + 1; j < ropes.Count; j++)
            {
                List<int> rest = [.. ropes.Where((_, at) => at != i && at != j), ropes[i] + ropes[j]];
                best = Math.Min(best, ropes[i] + ropes[j] + Best(rest));
            }
        return best;
    }

    [Fact]
    public void Noi_day_khop_cach_thu_het()
    {
        var random = new Random(1);
        for (int round = 0; round < 60; round++)
        {
            int[] ropes = Enumerable.Range(0, random.Next(6)).Select(_ => random.Next(1, 10)).ToArray();
            Assert.Equal(Best([.. ropes]), HeapPushPop.ConnectRopes(ropes));
        }
        Assert.Equal(29, HeapPushPop.ConnectRopes([4, 3, 2, 6]));
    }

    [Fact]
    public void Cac_loi_hay_gap()
    {
        Assert.Equal(9, HeapPushPop.Largest([4, 9, 2]));
        int[] far = [int.MaxValue, -5];
        Assert.Equal(-5, HeapPushPopMistakes.CompareWrong(far));
        Assert.Equal(int.MaxValue, HeapPushPopMistakes.CompareRight(far));
        Assert.False(HeapProperties.IsMinHeap(HeapPushPopMistakes.ChildWrong([9, 5, 2])));
        Assert.True(HeapProperties.IsMinHeap(HeapPushPopMistakes.ChildRight([9, 5, 2])));
    }
}

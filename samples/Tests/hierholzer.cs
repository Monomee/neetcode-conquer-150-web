using Lessons;

namespace Tests;

public class OneStrokeTests
{
    private static readonly (int a, int b)[] Envelope = [(0, 1), (1, 2), (0, 2), (0, 3), (1, 3), (3, 4), (2, 4), (2, 3)];

    private static bool Valid((int a, int b)[] edges, List<int> path)
    {
        static (int, int) Key(int a, int b) => (Math.Min(a, b), Math.Max(a, b));
        var walked = path.Zip(path.Skip(1), Key).Order();
        return walked.SequenceEqual(edges.Select(e => Key(e.a, e.b)).Order());
    }

    [Fact]
    public void Phong_bi()
    {
        Assert.Equal(0, OneStroke.FindStart(5, Envelope));
        Assert.Equal([0, 1, 2, 0, 3, 4, 2, 3, 1], OneStroke.Draw(5, Envelope, 0));
        Assert.False(Valid(Envelope, OneStrokeMistakes.EarlyWrong(5, Envelope, 0)));
        Assert.Equal(-1, OneStroke.FindStart(4, [(0, 1), (1, 2), (2, 3), (3, 0), (0, 2), (1, 3)]));
    }

    [Fact]
    public void Moi_hinh_sinh_tu_mot_net_deu_ve_duoc()
    {
        var random = new Random(1);
        for (int round = 0; round < 500; round++)
        {
            int n = random.Next(2, 7);
            int[] walk = [random.Next(n)];
            for (int step = random.Next(1, 12); step > 0; step--)
                walk = [.. walk, (walk[^1] + random.Next(1, n)) % n];
            (int, int)[] edges = [.. walk.Zip(walk.Skip(1))];
            random.Shuffle(edges);
            int start = OneStroke.FindStart(n, edges);
            Assert.True(Valid(edges, OneStroke.Draw(n, edges, start)));
            Assert.True(Valid(edges, OneStrokeMistakes.EarlyRight(n, edges, start)));
        }
    }
}

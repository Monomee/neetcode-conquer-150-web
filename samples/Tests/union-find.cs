using Lessons;

namespace Tests;

public class UnionFindTests
{
    [Fact]
    public void Khop_cach_to_nhan()
    {
        var random = new Random(1);
        for (int round = 0; round < 300; round++)
        {
            int n = random.Next(1, 9);
            var groups = new UnionFind(n);
            int[] label = Enumerable.Range(0, n).ToArray();
            var connected = Enumerable.Range(0, n).Select(_ => new int[n]).ToArray();
            for (int step = 0; step < n; step++)
            {
                int a = random.Next(n), b = random.Next(n);
                Assert.Equal(label[a] != label[b], groups.Union(a, b));
                connected[a][b] = connected[b][a] = 1;
                int from = label[b], to = label[a];
                for (int i = 0; i < n; i++) if (label[i] == from) label[i] = to;
                Assert.Equal(label.Distinct().Count(), groups.Groups);
                for (int i = 0; i < n; i++)
                    for (int j = 0; j < n; j++)
                        Assert.Equal(label[i] == label[j], groups.Find(i) == groups.Find(j));
            }
            Assert.Equal(label.Distinct().Count(), UnionFindLesson.CountProvinces(connected));
        }
    }

    [Fact]
    public void Cac_loi_hay_gap()
    {
        // nhóm {0} và nhóm {1, 2} có gốc là 1. Nối 0 với 2.
        Assert.False(UnionFindMistakes.TogetherRight(UnionFindMistakes.RootWrong([0, 1, 1], 0, 2), 0, 1));
        Assert.True(UnionFindMistakes.TogetherRight(UnionFindMistakes.RootRight([0, 1, 1], 0, 2), 0, 1));

        int[] chain = [0, 0, 1];
        Assert.False(UnionFindMistakes.TogetherWrong(chain, 1, 2));
        Assert.True(UnionFindMistakes.TogetherRight(chain, 1, 2));
    }
}

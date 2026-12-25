using Lessons;

namespace Tests;

public class HashImplementationTests
{
    [Fact]
    public void Giong_Dictionary_that_tren_thao_tac_ngau_nhien()
    {
        var random = new Random(1);
        for (int round = 0; round < 200; round++)
        {
            var mine = new MyHashMap();
            var real = new Dictionary<string, int>();
            for (int step = 0; step < 60; step++)
            {
                string key = new(Enumerable.Range(0, random.Next(1, 3)).Select(_ => (char)('a' + random.Next(5))).ToArray());
                if (random.Next(3) == 0)
                    Assert.Equal(real.Remove(key), mine.Remove(key));
                else
                {
                    mine.Put(key, step);
                    real[key] = step;
                }
                Assert.Equal(real.Count, mine.Count);
                string asked = ((char)('a' + random.Next(6))).ToString();
                Assert.Equal(real.TryGetValue(asked, out int expected), mine.TryGetValue(asked, out int actual));
                Assert.Equal(expected, actual);
            }
        }
    }

    // Cùng các giá trị này nằm trong src/viz/hash-implementation.test.ts
    [Theory]
    [InlineData("", 0)]
    [InlineData("cat", 98262)]
    [InlineData("mèo", 112052)]
    [InlineData("Aab", 65570)]
    [InlineData("BCC", 65570)]
    [InlineData("zzzzzzzz", 237460736)]
    public void Ham_bam(string key, int expected) => Assert.Equal(expected, MyHashMap.Hash(key));

    [Fact]
    public void Thieu_GetHashCode_thi_khong_tim_lai_duoc()
    {
        var wrong = new HashSet<SpotWrong> { new() { X = 1, Y = 2 } };
        Assert.DoesNotContain(new SpotWrong { X = 1, Y = 2 }, wrong);
        var right = new HashSet<Spot> { new() { X = 1, Y = 2 } };
        Assert.Contains(new Spot { X = 1, Y = 2 }, right);
    }

    [Fact]
    public void Struct_khong_co_IEquatable_thi_sinh_rac_moi_lan_tra()
    {
        var slow = new HashSet<CellSlow> { new() { X = 1, Y = 2 } };
        var fast = new HashSet<Cell> { new() { X = 1, Y = 2 } };
        static long Allocated(Func<bool> look)
        {
            look();
            long before = GC.GetAllocatedBytesForCurrentThread();
            for (int i = 0; i < 1000; i++) Assert.True(look());
            return GC.GetAllocatedBytesForCurrentThread() - before;
        }
        Assert.True(Allocated(() => slow.Contains(new CellSlow { X = 1, Y = 2 })) > 10_000);
        Assert.Equal(0, Allocated(() => fast.Contains(new Cell { X = 1, Y = 2 })));
    }

    [Fact]
    public void Sua_khoa_dang_nam_trong_bang()
    {
        Assert.False(HashImplementationMistakes.ChangeKeyWrong());
        Assert.True(HashImplementationMistakes.ChangeKey());
    }

    [Fact]
    public void Dictionary_that_gian_theo_so_nguyen_to()
    {
        var map = new Dictionary<int, int>();
        var capacities = new List<int> { map.Capacity };
        for (int i = 0; i < 18; i++)
        {
            map[i] = i;
            if (map.Capacity != capacities[^1]) capacities.Add(map.Capacity);
        }
        Assert.Equal([0, 3, 7, 17, 37], capacities);
    }
}

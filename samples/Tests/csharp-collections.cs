using Lessons;

namespace Tests;

public class CSharpCollectionsTests
{
    [Fact]
    public void Ba_cach_dem_cho_cung_ket_qua()
    {
        var random = new Random(1);
        for (int round = 0; round < 300; round++)
        {
            string s = new(Enumerable.Range(0, random.Next(20)).Select(_ => (char)('a' + random.Next(26))).ToArray());
            var expected = s.GroupBy(c => c).ToDictionary(g => g.Key, g => g.Count());
            Assert.Equal(expected, CSharpCollections.CountWithDictionary(s));
            Assert.Equal(expected, CSharpCollections.CountWithList(s).ToDictionary(x => x.Letter, x => x.Times));
            int[] array = CSharpCollections.CountWithArray(s);
            for (int i = 0; i < 26; i++)
                Assert.Equal(expected.GetValueOrDefault((char)('a' + i)), array[i]);
        }
    }

    [Fact]
    public void Xep_hang_theo_diem_roi_theo_ten() =>
        Assert.Equal(
            [("An", 9), ("Chi", 7), ("Bình", 5)],
            CSharpCollections.Rank([("Bình", 5), ("Chi", 7), ("An", 9)]));

    [Fact]
    public void Bang_diem_thi_xep_theo_ten() =>
        Assert.Equal([("An", 5), ("Chi", 5)], CSharpCollections.Rank([("Chi", 5), ("An", 5)]));

    [Fact]
    public void PriorityQueue_lay_so_nho_nhat_truoc()
    {
        (string, int)[] enemies = [("cỏ", 1), ("boss", 9), ("lính", 5)];
        Assert.Equal("cỏ", CSharpCollectionsMistakes.BiggestWrong(enemies));
        Assert.Equal("boss", CSharpCollectionsMistakes.Biggest(enemies));
    }

    [Fact]
    public void PriorityQueue_bang_uu_tien_thi_khong_giu_thu_tu_vao()
    {
        var queue = new PriorityQueue<char, int>();
        foreach (char c in "ABCDEF") queue.Enqueue(c, 1);
        string order = "";
        while (queue.Count > 0) order += queue.Dequeue();
        Assert.NotEqual("ABCDEF", order);

        // thêm số thứ tự vào ưu tiên thì vào trước ra trước
        var stable = new PriorityQueue<char, (int, int)>();
        foreach (char c in "ABCDEF") stable.Enqueue(c, (1, stable.Count));
        order = "";
        while (stable.Count > 0) order += stable.Dequeue();
        Assert.Equal("ABCDEF", order);
    }

    [Fact]
    public void Tru_trong_ham_so_sanh_thi_tran()
    {
        int[] Nums() => [2_000_000_000, -2_000_000_000, 0];
        Assert.NotEqual(Nums().Order(), CSharpCollectionsMistakes.SortWrong(Nums()));
        Assert.Equal(Nums().Order(), CSharpCollectionsMistakes.Sort(Nums()));
    }

    [Fact]
    public void Noi_chuoi_va_tra_gia()
    {
        string[] words = ["a", "bc", "", "d"];
        Assert.Equal("abcd", CSharpCollectionsMistakes.JoinWrong(words));
        Assert.Equal("abcd", CSharpCollectionsMistakes.Join(words));

        var prices = new Dictionary<string, int> { ["kiếm"] = 50 };
        foreach (string item in new[] { "kiếm", "khiên" })
            Assert.Equal(CSharpCollectionsMistakes.PriceTwice(prices, item), CSharpCollectionsMistakes.PriceOnce(prices, item));
        Assert.Equal(-1, CSharpCollectionsMistakes.PriceOnce(prices, "khiên"));
    }
}

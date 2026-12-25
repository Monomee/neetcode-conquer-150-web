using Lessons;

namespace Tests;

public class DynamicArraysTests
{
    private static int[] Items(MyList<int> list) =>
        Enumerable.Range(0, list.Count).Select(i => list[i]).ToArray();

    [Fact]
    public void MyList_giong_List_that_tren_thao_tac_ngau_nhien()
    {
        var random = new Random(1);
        for (int round = 0; round < 200; round++)
        {
            var mine = new MyList<int>();
            var real = new List<int>();
            for (int step = 0; step < 60; step++)
            {
                int op = random.Next(3), value = random.Next(100);
                if (op == 0) { mine.Add(value); real.Add(value); }
                else if (op == 1)
                {
                    int index = random.Next(real.Count + 1);
                    mine.Insert(index, value);
                    real.Insert(index, value);
                }
                else if (real.Count > 0)
                {
                    int index = random.Next(real.Count);
                    mine.RemoveAt(index);
                    real.RemoveAt(index);
                }
                Assert.Equal(real, Items(mine));
            }
        }
    }

    [Fact]
    public void MyList_bao_loi_khi_chi_so_sai()
    {
        var list = new MyList<int>();
        Assert.Throws<ArgumentOutOfRangeException>(() => list.RemoveAt(0));
        Assert.Throws<ArgumentOutOfRangeException>(() => list.Insert(1, 5));
        Assert.Throws<ArgumentOutOfRangeException>(() => list.Insert(-1, 5));
    }

    [Fact]
    public void MyList_gap_doi_suc_chua_khi_day()
    {
        var list = new MyList<int>();
        var seen = new List<int>();
        for (int i = 0; i < 9; i++)
        {
            list.Add(i);
            if (seen.LastOrDefault() != list.Capacity) seen.Add(list.Capacity);
        }
        Assert.Equal([2, 4, 8, 16], seen);
    }

    // Bài học nói List<T> thật đi từ 0 lên 4 rồi gấp đôi.
    [Fact]
    public void List_that_di_tu_0_len_4_roi_gap_doi()
    {
        var list = new List<int>();
        var seen = new List<int> { list.Capacity };
        for (int i = 0; i < 9; i++)
        {
            list.Add(i);
            if (seen[^1] != list.Capacity) seen.Add(list.Capacity);
        }
        Assert.Equal([0, 4, 8, 16], seen);
    }

    [Fact]
    public void Lay_tu_dau_ca_hai_cach_cung_thu_tu()
    {
        var slow = new List<int>();
        var fast = new List<int>();
        DynamicArraysMistakes.DrainSlow([3, 1, 2], slow.Add);
        DynamicArraysMistakes.DrainFast([3, 1, 2], fast.Add);
        Assert.Equal([3, 1, 2], slow);
        Assert.Equal(slow, fast);
    }

    [Fact]
    public void Xoa_khi_duyet_xuoi_bo_sot_so_am_dung_canh_nhau()
    {
        var wrong = new List<int> { 5, -1, -2, 7 };
        DynamicArraysMistakes.RemoveNegativesWrong(wrong);
        Assert.Equal([5, -2, 7], wrong);

        var right = new List<int> { 5, -1, -2, 7 };
        DynamicArraysMistakes.RemoveNegatives(right);
        Assert.Equal([5, 7], right);
    }

    [Fact]
    public void Capacity_khong_phai_Count()
    {
        Assert.Throws<ArgumentOutOfRangeException>(() => DynamicArraysMistakes.SquaresWrong(3));
        Assert.Equal([0, 1, 4], DynamicArraysMistakes.Squares(3));
    }
}

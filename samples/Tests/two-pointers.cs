using Lessons;

namespace Tests;

public class TwoPointersTests
{
    private static int[] RandomSorted(Random random) =>
        Enumerable.Range(0, random.Next(9)).Select(_ => random.Next(-6, 7)).Order().ToArray();

    [Fact]
    public void Binh_phuong_va_xoa_trung_ngau_nhien()
    {
        var random = new Random(1);
        for (int round = 0; round < 500; round++)
        {
            int[] nums = RandomSorted(random);
            var squares = nums.Select(x => x * x).Order();
            Assert.Equal(squares, TwoPointers.SortedSquares(nums));
            Assert.Equal(squares, TwoPointersMistakes.Squares(nums));

            int[] expected = nums.Distinct().ToArray();
            Assert.Equal(expected.Length, TwoPointersMistakes.CountGroups(nums));
            int kept = TwoPointers.Unique(nums);
            Assert.Equal(expected, nums[..kept]);
        }
    }

    [Fact]
    public void Dung_som_thi_sot_so_cuoi()
    {
        Assert.Equal([0, 4, 9], TwoPointersMistakes.SquaresWrong([-3, 1, 2]));
        Assert.Equal([1, 4, 9], TwoPointersMistakes.Squares([-3, 1, 2]));
    }

    [Fact]
    public void Bo_qua_so_trung_ma_khong_xem_bien_thi_nem_loi()
    {
        Assert.Throws<IndexOutOfRangeException>(() => TwoPointersMistakes.CountGroupsWrong([1, 2, 2]));
        Assert.Equal(2, TwoPointersMistakes.CountGroups([1, 2, 2]));
    }

    [Fact]
    public void Chua_sap_xep_thi_dem_sai()
    {
        Assert.Equal(3, TwoPointersMistakes.UniqueWrong([3, 1, 3]));
        Assert.Equal(2, TwoPointersMistakes.UniqueRight([3, 1, 3]));
    }
}

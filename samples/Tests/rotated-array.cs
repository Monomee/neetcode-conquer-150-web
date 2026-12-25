using Lessons;

namespace Tests;

public class RotatedArrayTests
{
    [Fact]
    public void Dinh_cua_mang_hinh_nui()
    {
        var random = new Random(1);
        for (int round = 0; round < 500; round++)
        {
            int[] nums = Enumerable.Range(0, 20).OrderBy(_ => random.Next()).Take(random.Next(3, 10)).Order().ToArray();
            int top = nums[^1];
            int[] rest = nums[..^1];
            int cut = random.Next(1, rest.Length);
            var mixed = rest.OrderBy(_ => random.Next()).ToArray();
            int[] a = [.. mixed[..cut].Order(), top, .. mixed[cut..].OrderDescending()];
            Assert.Equal(cut, RotatedArray.PeakIndex(a));
            Assert.Equal(cut, RotatedArrayMistakes.KeepPeak(a));
        }
    }

    [Fact]
    public void Nua_trai_da_sap_xep_khi_dau_khong_lon_hon_giua()
    {
        for (int n = 1; n < 9; n++)
            for (int k = 0; k < n; k++)
            {
                int[] a = Enumerable.Range(0, n).Select(i => (i + k) % n).ToArray();
                for (int mid = 0; mid < n; mid++)
                {
                    bool left = a[..(mid + 1)].SequenceEqual(a[..(mid + 1)].Order());
                    bool right = a[mid..].SequenceEqual(a[mid..].Order());
                    Assert.True(left || right);
                    Assert.Equal(left, RotatedArrayMistakes.LeftSorted(a, 0, mid));
                }
            }
    }

    [Fact]
    public void Cac_loi_hay_gap()
    {
        Assert.NotEqual(1, RotatedArrayMistakes.SkipPeak([1, 5, 2]));
        Assert.False(RotatedArrayMistakes.LeftSortedWrong([3, 1], 0, 0));
        Assert.True(RotatedArrayMistakes.LeftSorted([3, 1], 0, 0));
    }
}

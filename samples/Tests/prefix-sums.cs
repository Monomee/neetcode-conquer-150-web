using Lessons;

namespace Tests;

public class PrefixSumsTests
{
    private static int[] RandomArray(Random random) =>
        Enumerable.Range(0, random.Next(10)).Select(_ => random.Next(-5, 6)).ToArray();

    private static long NaiveSum(int[] nums, int l, int r)
    {
        long sum = 0;
        for (int i = l; i <= r; i++) sum += nums[i];
        return sum;
    }

    private static int NaiveCount(int[] nums, int k)
    {
        int count = 0;
        for (int l = 0; l < nums.Length; l++)
            for (int r = l; r < nums.Length; r++)
                if (NaiveSum(nums, l, r) == k) count++;
        return count;
    }

    [Fact]
    public void Tong_doan_giong_cong_tung_so()
    {
        var random = new Random(1);
        for (int round = 0; round < 300; round++)
        {
            int[] nums = RandomArray(random);
            var sums = new RangeSum(nums);
            for (int l = 0; l < nums.Length; l++)
                for (int r = l; r < nums.Length; r++)
                    Assert.Equal(NaiveSum(nums, l, r), sums.Sum(l, r));
        }
    }

    [Fact]
    public void Dem_doan_con_giong_cach_ngay_tho()
    {
        var random = new Random(1);
        for (int round = 0; round < 1000; round++)
        {
            int[] nums = RandomArray(random);
            int k = random.Next(-4, 5);
            Assert.Equal(NaiveCount(nums, k), PrefixSums.CountSubarrays(nums, k));
        }
    }

    [Fact]
    public void Prefix_dai_n_thi_hong_khi_l_bang_0()
    {
        Assert.Equal(5, PrefixSumsMistakes.SumWrong([1, 2, 3], 1, 2));
        Assert.Throws<IndexOutOfRangeException>(() => PrefixSumsMistakes.SumWrong([1, 2, 3], 0, 2));
        Assert.Equal(6, new RangeSum([1, 2, 3]).Sum(0, 2));
    }

    [Fact]
    public void Prefix_kieu_int_bi_tran()
    {
        int[] nums = [int.MaxValue, 1];
        Assert.Equal(int.MinValue, PrefixSumsMistakes.BuildWrong(nums)[2]);
        Assert.Equal(2147483648L, PrefixSumsMistakes.Build(nums)[2]);
    }

    [Fact]
    public void Quen_nap_san_0_thi_dem_thieu()
    {
        Assert.Equal(1, PrefixSumsMistakes.CountWrong([3, 1, 2], 3)); // bỏ sót đoạn [3]
        Assert.Equal(2, PrefixSums.CountSubarrays([3, 1, 2], 3));
    }
}

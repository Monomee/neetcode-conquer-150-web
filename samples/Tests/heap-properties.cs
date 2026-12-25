using Lessons;

namespace Tests;

public class HeapPropertiesTests
{
    [Fact]
    public void Kiem_tra_min_heap()
    {
        var random = new Random(1);
        for (int round = 0; round < 2000; round++)
        {
            int[] nums = Enumerable.Range(0, random.Next(7)).Select(_ => random.Next(6)).ToArray();
            bool expected = Enumerable.Range(0, nums.Length).All(i =>
                (2 * i + 1 >= nums.Length || nums[i] <= nums[2 * i + 1]) &&
                (2 * i + 2 >= nums.Length || nums[i] <= nums[2 * i + 2]));
            Assert.Equal(expected, HeapProperties.IsMinHeap(nums));
            Assert.Equal(expected, HeapPropertiesMistakes.ParentRight(nums));
            Assert.Equal(nums.Order(), HeapPropertiesMistakes.ReadRight(nums));
        }
    }

    [Fact]
    public void Hang_doi_uu_tien()
    {
        Assert.Equal(["cứu", "đánh", "nhặt"], HeapProperties.ServeInOrder([("nhặt", 5), ("cứu", 1), ("đánh", 2)]));
    }

    [Fact]
    public void Cac_loi_hay_gap()
    {
        Assert.True(HeapProperties.IsMinHeap([1, 5, 2, 6, 7, 3]));
        Assert.True(HeapPropertiesMistakes.ParentRight([1, 3, 2, 4]));
        Assert.True(HeapPropertiesMistakes.ParentRight([1, 5, 2]));
        Assert.False(HeapPropertiesMistakes.ParentWrong([1, 5, 2])); // so nhầm 2 với anh em của nó là 5
        Assert.NotEqual([1, 2, 3, 4, 5], HeapPropertiesMistakes.ReadWrong([5, 4, 3, 2, 1]));
    }
}

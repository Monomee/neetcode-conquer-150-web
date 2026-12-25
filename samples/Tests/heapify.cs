using Lessons;

namespace Tests;

public class HeapifyTests
{
    [Fact]
    public void Heap_sort_khop_Array_Sort()
    {
        var random = new Random(1);
        for (int round = 0; round < 1000; round++)
        {
            int[] nums = Enumerable.Range(0, random.Next(20)).Select(_ => random.Next(-20, 20)).ToArray();
            int[] sorted = [.. nums];
            Heapify.HeapSort(sorted);
            Assert.Equal(nums.Order(), sorted);
            int k = random.Next(nums.Length + 1);
            Assert.Equal(nums.Order().Take(k), Heapify.Smallest(nums, k));
            Assert.Equal(nums.DefaultIfEmpty().Max(), HeapifyMistakes.OrderRight([.. nums]).FirstOrDefault());
        }
    }

    [Fact]
    public void Dung_tu_goc_xuong_thi_sai()
    {
        Assert.NotEqual(7, HeapifyMistakes.OrderWrong([1, 2, 3, 4, 5, 6, 7])[0]);
        Assert.Equal(7, HeapifyMistakes.OrderRight([1, 2, 3, 4, 5, 6, 7])[0]);
    }
}

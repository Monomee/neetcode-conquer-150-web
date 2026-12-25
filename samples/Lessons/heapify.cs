namespace Lessons;

public static class Heapify
{
    #region heap-sort
    public static void HeapSort(int[] nums)
    {
        for (int i = nums.Length / 2 - 1; i >= 0; i--)
            SiftDown(nums, i, nums.Length); //# build

        for (int end = nums.Length - 1; end > 0; end--)
        {
            (nums[0], nums[end]) = (nums[end], nums[0]); //# swap
            SiftDown(nums, 0, end); //# sink
        }
    } //# done

    // cho nums[i] chìm xuống trong phần heap dài size
    private static void SiftDown(int[] nums, int i, int size)
    {
        while (2 * i + 1 < size)
        {
            int child = 2 * i + 1; // chọn con lớn hơn
            if (child + 1 < size && nums[child + 1] > nums[child]) child++;
            if (nums[i] >= nums[child]) return; //# stop
            (nums[i], nums[child]) = (nums[child], nums[i]); //# down
            i = child;
        }
    }
    #endregion

    public static List<int> Smallest(int[] nums, int k)
    {
        #region from-list
        // dựng một lần, O(n)
        var heap = new PriorityQueue<int, int>(
            nums.Select(x => (x, x)));
        #endregion
        return Enumerable.Range(0, k).Select(_ => heap.Dequeue()).ToList();
    }
}

public static class HeapifyMistakes
{
    private static void SiftDown(int[] nums, int i)
    {
        while (2 * i + 1 < nums.Length)
        {
            int child = 2 * i + 1;
            if (child + 1 < nums.Length && nums[child + 1] > nums[child]) child++;
            if (nums[i] >= nums[child]) return;
            (nums[i], nums[child]) = (nums[child], nums[i]);
            i = child;
        }
    }

    public static int[] OrderWrong(int[] nums)
    {
        #region order-wrong
        // từ gốc xuống: số lớn ở đáy không lên tới đỉnh
        for (int i = 0; i < nums.Length / 2; i++)
            SiftDown(nums, i);
        #endregion
        return nums;
    }

    public static int[] OrderRight(int[] nums)
    {
        #region order-right
        // từ dưới lên: hai cây con luôn đã là heap
        for (int i = nums.Length / 2 - 1; i >= 0; i--)
            SiftDown(nums, i);
        #endregion
        return nums;
    }
}

namespace Lessons;

public static class HeapProperties
{
    #region is-min-heap
    public static bool IsMinHeap(int[] nums)
    {
        for (int i = 1; i < nums.Length; i++)
        {
            int parent = (i - 1) / 2; //# parent
            if (nums[parent] > nums[i]) return false; //# broken
        }
        return true; //# done
    }
    #endregion

    #region priority-queue
    // lấy ra theo thứ tự ưu tiên, số nhỏ ra trước
    public static List<string> ServeInOrder((string name, int priority)[] jobs)
    {
        var queue = new PriorityQueue<string, int>();
        foreach (var (name, priority) in jobs) queue.Enqueue(name, priority);

        var served = new List<string>();
        while (queue.Count > 0) served.Add(queue.Dequeue());
        return served;
    }
    #endregion
}

public static class HeapPropertiesMistakes
{
    public static bool ParentWrong(int[] nums)
    {
        for (int i = 1; i < nums.Length; i++)
        {
            #region parent-wrong
            // công thức của mảng bắt đầu từ 1
            int parent = i / 2;
            #endregion
            if (nums[parent] > nums[i]) return false;
        }
        return true;
    }

    public static bool ParentRight(int[] nums)
    {
        for (int i = 1; i < nums.Length; i++)
        {
            #region parent-right
            // mảng bắt đầu từ 0
            int parent = (i - 1) / 2;
            #endregion
            if (nums[parent] > nums[i]) return false;
        }
        return true;
    }

    public static List<int> ReadWrong(int[] nums)
    {
        var heap = new PriorityQueue<int, int>(nums.Select(x => (x, x)));
        #region read-wrong
        // thứ tự nằm trong mảng, chưa phải tăng dần
        var sorted = heap.UnorderedItems
            .Select(item => item.Element).ToList();
        #endregion
        return sorted;
    }

    public static List<int> ReadRight(int[] nums)
    {
        var heap = new PriorityQueue<int, int>(nums.Select(x => (x, x)));
        #region read-right
        // lấy ra từng cái mới đúng thứ tự
        var sorted = new List<int>();
        while (heap.Count > 0) sorted.Add(heap.Dequeue());
        #endregion
        return sorted;
    }
}

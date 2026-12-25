namespace Lessons;

public static class TwoHeaps
{
    #region ipo
    // vốn ban đầu w, làm nhiều nhất k dự án, xong thì lãi cộng vào vốn
    public static int MaxCapital(
        int k, int w, (int capital, int profit)[] projects)
    {
        // locked: vốn ít ra trước, open: lãi nhiều ra trước
        var locked = new PriorityQueue<int, int>();
        var open = new PriorityQueue<int, int>();
        foreach (var (capital, profit) in projects)
            locked.Enqueue(profit, capital); //# start

        for (; k > 0; k--)
        {
            while (locked.TryPeek(out int profit, out int capital)
                && capital <= w)
            {
                locked.Dequeue();
                open.Enqueue(profit, -profit); //# unlock
            }
            if (open.Count == 0) break; //# stuck
            w += open.Dequeue(); //# take
        }
        return w; //# done
    }
    #endregion
}

public static class TwoHeapsMistakes
{
    public static int[] PeekWrong(int[] nums)
    {
        #region empty-wrong
        var heap = new PriorityQueue<int, int>();
        foreach (int x in nums) heap.Enqueue(x, x);
        // heap rỗng thì Peek ném InvalidOperationException
        return heap.Peek() > 10 ? [heap.Peek()] : [];
        #endregion
    }

    public static int[] PeekRight(int[] nums)
    {
        #region empty-right
        var heap = new PriorityQueue<int, int>();
        foreach (int x in nums) heap.Enqueue(x, x);
        // TryPeek trả về false khi rỗng
        return heap.TryPeek(out int top, out _) && top > 10 ? [top] : [];
        #endregion
    }
}

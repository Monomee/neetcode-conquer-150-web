namespace Lessons;

#region min-heap
public class MinHeap
{
    private readonly List<int> items = new();
    public int Count => items.Count;
    public int Peek() => items[0];

    public void Push(int x)
    {
        items.Add(x); //# add
        int i = items.Count - 1;
        while (i > 0 && items[i] < items[(i - 1) / 2])
        {
            Swap(i, (i - 1) / 2); //# up
            i = (i - 1) / 2;
        }
    }

    public int Pop()
    {
        int top = items[0]; //# top
        items[0] = items[^1]; //# last
        items.RemoveAt(items.Count - 1);
        int i = 0;
        while (2 * i + 1 < items.Count)
        {
            int child = 2 * i + 1; // chọn con nhỏ hơn
            if (child + 1 < items.Count && items[child + 1] < items[child]) child++;
            if (items[i] <= items[child]) break; //# stop
            Swap(i, child); //# down
            i = child;
        }
        return top;
    }

    private void Swap(int a, int b) =>
        (items[a], items[b]) = (items[b], items[a]);
}
#endregion

public static class HeapPushPop
{
    #region ropes
    // nối hai đoạn dây tốn bằng tổng độ dài của chúng
    public static int ConnectRopes(int[] lengths)
    {
        var heap = new PriorityQueue<int, int>();
        foreach (int x in lengths) heap.Enqueue(x, x); //# start
        int cost = 0;
        while (heap.Count > 1)
        {
            int rope = heap.Dequeue() + heap.Dequeue(); //# take
            cost += rope;
            heap.Enqueue(rope, rope); //# join
        }
        return cost; //# done
    }
    #endregion

    public static int Largest(int[] nums)
    {
        #region max-heap
        // đảo bộ so sánh: số lớn ra trước
        var heap = new PriorityQueue<int, int>(
            Comparer<int>.Create((a, b) => b.CompareTo(a)));
        #endregion
        foreach (int x in nums) heap.Enqueue(x, x);
        return heap.Dequeue();
    }
}

public static class HeapPushPopMistakes
{
    public static int CompareWrong(int[] nums)
    {
        #region compare-wrong
        // phép trừ tràn số khi hai số cách nhau quá xa
        var heap = new PriorityQueue<int, int>(
            Comparer<int>.Create((a, b) => b - a));
        #endregion
        foreach (int x in nums) heap.Enqueue(x, x);
        return heap.Dequeue();
    }

    public static int CompareRight(int[] nums)
    {
        #region compare-right
        var heap = new PriorityQueue<int, int>(
            Comparer<int>.Create((a, b) => b.CompareTo(a)));
        #endregion
        foreach (int x in nums) heap.Enqueue(x, x);
        return heap.Dequeue();
    }

    public static int[] ChildWrong(int[] items)
    {
        int i = 0;
        #region child-wrong
        // chỉ nhìn con trái: con phải có thể nhỏ hơn
        int child = 2 * i + 1;
        if (items[i] > items[child])
            (items[i], items[child]) = (items[child], items[i]);
        #endregion
        return items;
    }

    public static int[] ChildRight(int[] items)
    {
        int i = 0;
        #region child-right
        int child = 2 * i + 1;
        if (child + 1 < items.Length
            && items[child + 1] < items[child]) child++;
        if (items[i] > items[child])
            (items[i], items[child]) = (items[child], items[i]);
        #endregion
        return items;
    }
}

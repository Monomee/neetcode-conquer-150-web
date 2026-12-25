namespace Lessons;

#region my-list
public class MyList<T>
{
    private T[] items;

    public int Count { get; private set; }
    public int Capacity => items.Length;

    public MyList(int capacity = 2)
    {
        items = new T[Math.Max(capacity, 1)];
    }

    public T this[int index]
    {
        get
        {
            CheckIndex(index, Count - 1);
            return items[index];
        }
    }

    public void Add(T value)
    {
        if (Count == items.Length) Grow(); //# add-full
        items[Count] = value; //# add-write
        Count++;
    }

    public void Insert(int index, T value)
    {
        CheckIndex(index, Count);
        if (Count == items.Length) Grow(); //# insert-full
        for (int i = Count; i > index; i--)
            items[i] = items[i - 1]; //# insert-shift
        items[index] = value; //# insert-write
        Count++;
    }

    public void RemoveAt(int index)
    {
        CheckIndex(index, Count - 1);
        for (int i = index; i < Count - 1; i++)
            items[i] = items[i + 1]; //# remove-shift
        Count--;
        items[Count] = default!; //# remove-clear
    }

    private void Grow()
    {
        var bigger = new T[items.Length * 2]; //# grow-alloc
        for (int i = 0; i < Count; i++)
            bigger[i] = items[i]; //# grow-copy
        items = bigger; //# grow-swap
    }

    private static void CheckIndex(int index, int max)
    {
        if (index < 0 || index > max)
            throw new ArgumentOutOfRangeException(nameof(index));
    }
}
#endregion

public static class DynamicArraysMistakes
{
    public static void DrainSlow(List<int> queue, Action<int> handle)
    {
        #region drain-wrong
        while (queue.Count > 0)
        {
            handle(queue[0]);
            queue.RemoveAt(0); // dời mọi phần tử còn lại
        }
        #endregion
    }

    public static void DrainFast(List<int> queue, Action<int> handle)
    {
        #region drain-right
        for (int i = 0; i < queue.Count; i++)
            handle(queue[i]);
        queue.Clear();
        #endregion
    }

    public static void RemoveNegativesWrong(List<int> numbers)
    {
        #region remove-wrong
        for (int i = 0; i < numbers.Count; i++)
            if (numbers[i] < 0)
                // số kế tiếp dồn về i, rồi i++ nhảy qua
                numbers.RemoveAt(i);
        #endregion
    }

    public static void RemoveNegatives(List<int> numbers)
    {
        #region remove-right
        for (int i = numbers.Count - 1; i >= 0; i--)
            if (numbers[i] < 0)
                // chỉ dồn những số đã xét rồi
                numbers.RemoveAt(i);
        #endregion
    }

    public static List<int> SquaresWrong(int n)
    {
        #region capacity-wrong
        var squares = new List<int>(n);
        for (int i = 0; i < n; i++)
            squares[i] = i * i; // Count vẫn là 0 nên ném lỗi
        #endregion
        return squares;
    }

    public static List<int> Squares(int n)
    {
        #region capacity-right
        var squares = new List<int>(n);
        for (int i = 0; i < n; i++)
            squares.Add(i * i); // không phải cấp lại mảng
        #endregion
        return squares;
    }
}

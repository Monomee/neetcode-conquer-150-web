namespace Lessons;

public static class MonotonicStack
{
    #region next-greater
    public static int[] NextGreater(int[] asked, int[] nums)
    {
        var next = new Dictionary<int, int>();
        var stack = new Stack<int>(); //# init
        foreach (int x in nums)
        {
            while (stack.Count > 0 && stack.Peek() < x)
                next[stack.Pop()] = x; //# pop
            stack.Push(x); //# push
        }

        // số nào còn trong stack thì không có đáp án //# rest
        var result = new int[asked.Length];
        for (int i = 0; i < asked.Length; i++)
            result[i] = next.GetValueOrDefault(asked[i], -1); //# answer
        return result;
    }
    #endregion
}

public static class MonotonicStackMistakes
{
    public static Dictionary<int, int> ByValue(int[] nums)
    {
        var next = new Dictionary<int, int>();
        #region value-wrong
        // 1, 2, 1: số 1 đứng sau bị ghi là có đáp án
        var stack = new Stack<int>();
        foreach (int x in nums)
        {
            while (stack.Count > 0 && stack.Peek() < x)
                next[stack.Pop()] = x;
            stack.Push(x);
        }
        #endregion
        return next;
    }

    public static int[] ByIndex(int[] nums)
    {
        var next = new int[nums.Length];
        Array.Fill(next, -1);
        #region value-right
        // stack giữ vị trí, mỗi vị trí một đáp án riêng
        var stack = new Stack<int>();
        for (int i = 0; i < nums.Length; i++)
        {
            while (stack.Count > 0 && nums[stack.Peek()] < nums[i])
                next[stack.Pop()] = nums[i];
            stack.Push(i);
        }
        #endregion
        return next;
    }

    public static Dictionary<int, int> OnlyOnce(int[] nums)
    {
        var next = new Dictionary<int, int>();
        var stack = new Stack<int>();
        #region if-wrong
        foreach (int x in nums)
        {
            // 2, 1, 3: chỉ đẩy được 1, còn 2 bị kẹt
            if (stack.Count > 0 && stack.Peek() < x)
                next[stack.Pop()] = x;
            stack.Push(x);
        }
        #endregion
        return next;
    }

    public static Dictionary<int, int> UntilBlocked(int[] nums)
    {
        var next = new Dictionary<int, int>();
        var stack = new Stack<int>();
        #region if-right
        foreach (int x in nums)
        {
            // đẩy tới khi gặp số không nhỏ hơn x
            while (stack.Count > 0 && stack.Peek() < x)
                next[stack.Pop()] = x;
            stack.Push(x);
        }
        #endregion
        return next;
    }
}

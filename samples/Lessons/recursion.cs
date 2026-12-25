using System.Runtime.CompilerServices;

namespace Lessons;

public static class Recursion
{
    #region sum
    // tổng các số từ vị trí i tới cuối mảng
    public static int Sum(int[] nums, int i)
    {
        if (i == nums.Length) return 0; //# base
        int rest = Sum(nums, i + 1); //# call
        return nums[i] + rest; //# return
    }
    #endregion

    #region fib
    public static int Fib(int n)
    {
        if (n <= 1) return n; //# base
        int a = Fib(n - 1); //# first
        int b = Fib(n - 2); //# second
        return a + b; //# return
    }
    #endregion

    #region hanoi
    // dời n đĩa từ cọc from sang cọc to
    public static void Hanoi(int n, char from, char to, char spare, List<string> moves)
    {
        if (n == 0) return;
        Hanoi(n - 1, from, spare, to, moves);
        moves.Add($"{from} → {to}"); // đĩa lớn nhất
        Hanoi(n - 1, spare, to, from, moves);
    }
    #endregion

    #region before
    // Before(3) ghi 3, 2, 1
    public static void Before(int n, List<int> log)
    {
        if (n == 0) return;
        log.Add(n);
        Before(n - 1, log);
    }
    #endregion

    #region after
    // After(3) ghi 1, 2, 3
    public static void After(int n, List<int> log)
    {
        if (n == 0) return;
        After(n - 1, log);
        log.Add(n);
    }
    #endregion
}

public static class RecursionMistakes
{
    // Ném lỗi bắt được trước khi tràn stack thật, vì StackOverflowException giết cả tiến trình.
    public static int StepsWrong(int n)
    {
        RuntimeHelpers.EnsureSufficientExecutionStack();
        #region base-wrong
        // n lẻ: 3, 1, -1, -3... nhảy qua số 0
        if (n == 0) return 0;
        return 1 + StepsWrong(n - 2);
        #endregion
    }

    public static int Steps(int n)
    {
        #region base-right
        // chặn mọi giá trị đi quá đích
        if (n <= 0) return 0;
        return 1 + Steps(n - 2);
        #endregion
    }

    public static int SumWrong(int[] nums, int i)
    {
        #region drop-wrong
        if (i == nums.Length) return 0;
        // tính xong rồi bỏ đi
        SumWrong(nums, i + 1);
        return nums[i];
        #endregion
    }

    public static int SumRight(int[] nums, int i)
    {
        #region drop-right
        if (i == nums.Length) return 0;
        // dùng kết quả của lời gọi con
        return nums[i] + SumRight(nums, i + 1);
        #endregion
    }
}

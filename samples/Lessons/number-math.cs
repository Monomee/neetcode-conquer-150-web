namespace Lessons;

public static class NumberMath
{
    #region count-digits
    public static int CountDigits(int n)
    {
        long rest = Math.Abs((long)n); //# start
        int count = 0;
        do
        {
            count++; // chữ số cuối là rest % 10 //# digit
            rest /= 10;
        } while (rest > 0);
        return count; //# done
    }
    #endregion

    #region gcd
    public static int Gcd(int a, int b)
    {
        while (b != 0) (a, b) = (b, a % b);
        return Math.Abs(a);
    }
    #endregion

    #region multiply
    // a * b mà chỉ dùng phép cộng, b >= 0
    public static long Multiply(int a, int b)
    {
        long result = 0, power = a; //# start
        while (b > 0)
        {
            if (b % 2 == 1) result += power; //# add
            power += power; //# double
            b /= 2;
        }
        return result; //# done
    }
    #endregion
}

public static class NumberMathMistakes
{
    public static bool NegateWrong(int n)
    {
        #region negate-wrong
        // int.MinValue đổi dấu vẫn là chính nó
        int positive = -n;
        #endregion
        return positive > 0;
    }

    public static bool NegateRight(int n)
    {
        #region negate-right
        // đổi sang long trước, rồi mới đổi dấu
        long positive = -(long)n;
        #endregion
        return positive > 0;
    }

    public static int WrapWrong(int index, int count)
    {
        #region wrap-wrong
        // index = -1 thì ra -1, ngoài mảng
        int slot = index % count;
        #endregion
        return slot;
    }

    public static int WrapRight(int index, int count)
    {
        #region wrap-right
        // cộng count để luôn nằm trong 0..count - 1
        int slot = (index % count + count) % count;
        #endregion
        return slot;
    }

    public static bool FitsWrong(int value, int digit)
    {
        #region overflow-wrong
        // tràn rồi mới hỏi thì đã muộn
        int next = value * 10 + digit;
        return next <= int.MaxValue;
        #endregion
    }

    public static bool FitsRight(int value, int digit)
    {
        #region overflow-right
        // tính bằng long rồi so với giới hạn
        long next = (long)value * 10 + digit;
        return next <= int.MaxValue;
        #endregion
    }
}

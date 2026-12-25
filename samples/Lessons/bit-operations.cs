namespace Lessons;

#region skill
[Flags]
public enum Skill
{
    None = 0,
    Jump = 1 << 0, // 0001
    Swim = 1 << 1, // 0010
    Fly = 1 << 2, // 0100
    Climb = 1 << 3, // 1000
}
#endregion

public static class BitOperations
{
    #region mask
    public static Skill TurnOn(Skill all, Skill one) =>
        all | one; //# on

    public static Skill TurnOff(Skill all, Skill one) =>
        all & ~one; //# off

    public static Skill Flip(Skill all, Skill one) =>
        all ^ one; //# flip

    public static bool Has(Skill all, Skill one) =>
        (all & one) != 0; //# check
    #endregion

    #region power-of-two
    public static bool IsPowerOfTwo(int n) =>
        n > 0 && (n & (n - 1)) == 0;
    #endregion
}

public static class BitOperationsMistakes
{
    public static int ShiftWrong(int x)
    {
        #region shift-wrong
        // x = -1: bên trái được lấp bằng bit 1, vẫn là -1
        int top = x >> 31;
        #endregion
        return top;
    }

    public static int ShiftRight(int x)
    {
        #region shift-right
        // >>> luôn lấp bằng bit 0: được 1
        int top = x >>> 31;
        #endregion
        return top;
    }

    public static long WideWrong(int k)
    {
        #region wide-wrong
        // k = 40: 1 là int nên chỉ dịch 40 % 32 = 8 bậc
        long mask = 1 << k;
        #endregion
        return mask;
    }

    public static long WideRight(int k)
    {
        #region wide-right
        // 1L là long, dịch được tới 63 bậc
        long mask = 1L << k;
        #endregion
        return mask;
    }

    public static bool PowerWrong(int n)
    {
        #region zero-wrong
        // n = 0: 0 & -1 cũng bằng 0
        bool power = (n & (n - 1)) == 0;
        #endregion
        return power;
    }

    public static bool PowerRight(int n)
    {
        #region zero-right
        // 0 và số âm không phải lũy thừa của 2
        bool power = n > 0 && (n & (n - 1)) == 0;
        #endregion
        return power;
    }
}

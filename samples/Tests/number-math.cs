using System.Numerics;
using Lessons;

namespace Tests;

public class NumberMathTests
{
    [Fact]
    public void Dem_chu_so_uoc_chung_va_nhan()
    {
        var random = new Random(1);
        for (int round = 0; round < 2000; round++)
        {
            int a = random.Next(-5000, 5000), b = random.Next(0, 5000);
            Assert.Equal(Math.Abs(a).ToString().Length, NumberMath.CountDigits(a));
            Assert.Equal((int)BigInteger.GreatestCommonDivisor(a, b), NumberMath.Gcd(a, b));
            Assert.Equal((long)a * b, NumberMath.Multiply(a, b));
        }
        Assert.Equal(1, NumberMath.CountDigits(0));
        Assert.Equal(10, NumberMath.CountDigits(int.MinValue));
        Assert.Equal((long)int.MaxValue * int.MaxValue, NumberMath.Multiply(int.MaxValue, int.MaxValue));
    }

    [Fact]
    public void Cac_loi_hay_gap()
    {
        Assert.False(NumberMathMistakes.NegateWrong(int.MinValue));
        Assert.True(NumberMathMistakes.NegateRight(int.MinValue));
        Assert.Equal(-1, NumberMathMistakes.WrapWrong(-1, 5));
        Assert.Equal(4, NumberMathMistakes.WrapRight(-1, 5));
        Assert.True(NumberMathMistakes.FitsWrong(int.MaxValue, 9));
        Assert.False(NumberMathMistakes.FitsRight(int.MaxValue, 9));
    }
}

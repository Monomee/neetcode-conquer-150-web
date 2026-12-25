using Lessons;

namespace Tests;

public class BitOperationsTests
{
    [Fact]
    public void Bat_tat_dao_kiem_tra()
    {
        for (int all = 0; all < 16; all++)
            for (int i = 0; i < 4; i++)
            {
                var (s, one) = ((Skill)all, (Skill)(1 << i));
                bool had = all / (1 << i) % 2 == 1;
                Assert.Equal(had, BitOperations.Has(s, one));
                Assert.True(BitOperations.Has(BitOperations.TurnOn(s, one), one));
                Assert.False(BitOperations.Has(BitOperations.TurnOff(s, one), one));
                Assert.Equal(!had, BitOperations.Has(BitOperations.Flip(s, one), one));
                Assert.Equal(s, BitOperations.Flip(BitOperations.Flip(s, one), one));
            }
    }

    [Fact]
    public void Luy_thua_cua_2()
    {
        var powers = Enumerable.Range(0, 31).Select(i => 1 << i).ToHashSet();
        for (int n = -5; n < 5000; n++)
        {
            Assert.Equal(powers.Contains(n), BitOperations.IsPowerOfTwo(n));
            Assert.Equal(powers.Contains(n), BitOperationsMistakes.PowerRight(n));
        }
        Assert.False(BitOperations.IsPowerOfTwo(int.MinValue));
    }

    [Fact]
    public void Cac_loi_hay_gap()
    {
        Assert.Equal(-1, BitOperationsMistakes.ShiftWrong(-1));
        Assert.Equal(1, BitOperationsMistakes.ShiftRight(-1));
        Assert.Equal(-4, -8 >> 1);
        Assert.Equal(256, BitOperationsMistakes.WideWrong(40));
        Assert.Equal(1_099_511_627_776, BitOperationsMistakes.WideRight(40));
        Assert.True(BitOperationsMistakes.PowerWrong(0));
        Assert.False(BitOperationsMistakes.PowerRight(0));
    }
}

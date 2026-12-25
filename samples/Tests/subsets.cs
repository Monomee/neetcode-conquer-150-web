using Lessons;

namespace Tests;

public class SubsetsTests
{
    [Fact]
    public void Moi_chuoi_nhi_phan()
    {
        for (int n = 0; n < 10; n++)
        {
            var expected = Enumerable.Range(0, 1 << n).Select(x => n == 0 ? "" : Convert.ToString(x, 2).PadLeft(n, '0'));
            Assert.Equal(expected, SubsetsLesson.BinaryStrings(n));
            Assert.Equal(expected, SubsetsMistakes.UndoRight(n));
        }
    }

    [Fact]
    public void Quen_tra_lai_thi_sai()
    {
        Assert.NotEqual(["00", "01", "10", "11"], SubsetsMistakes.UndoWrong(2));
    }
}

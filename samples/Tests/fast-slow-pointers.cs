#nullable disable
using Lessons;

namespace Tests;

public class FastSlowPointersTests
{
    [Fact]
    public void Nut_giua()
    {
        Assert.Null(FastSlowPointers.Middle(null));
        for (int n = 1; n < 12; n++)
        {
            ListNode head = SinglyLinkedListsTests.Build(Enumerable.Range(0, n).ToArray());
            Assert.Equal(n / 2, FastSlowPointers.Middle(head).val);
            Assert.Equal(n / 2, FastSlowPointersMistakes.CheckRight(head).val);
            Assert.Equal(n / 2, FastSlowPointersMistakes.SecondMiddle(head).val);
            Assert.Equal((n - 1) / 2, FastSlowPointersMistakes.FirstMiddle(head).val);
        }
    }

    [Fact]
    public void Kiem_tra_sai_thu_tu_thi_nem_loi()
    {
        Assert.Throws<NullReferenceException>(
            () => FastSlowPointersMistakes.CheckWrong(SinglyLinkedListsTests.Build(1, 2)));
    }
}

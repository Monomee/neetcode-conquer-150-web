#nullable disable
using Lessons;

namespace Tests;

public class SinglyLinkedListsTests
{
    public static ListNode Build(params int[] nums)
    {
        ListNode head = null;
        foreach (int x in nums.Reverse()) head = new ListNode(x, head);
        return head;
    }

    public static int[] Read(ListNode head)
    {
        var nums = new List<int>();
        for (; head != null; head = head.next) nums.Add(head.val);
        return [.. nums];
    }

    [Fact]
    public void Chen_va_xoa_khop_List()
    {
        var random = new Random(1);
        for (int round = 0; round < 500; round++)
        {
            int[] nums = Enumerable.Range(0, random.Next(8)).Select(_ => random.Next(4)).ToArray();
            int k = random.Next(nums.Length + 1);
            var expected = nums.ToList();
            expected.Insert(k, 9);
            Assert.Equal(expected, Read(SinglyLinkedLists.Insert(Build(nums), k, 9)));

            int val = random.Next(4);
            Assert.Equal(nums.Where(x => x != val), Read(SinglyLinkedLists.RemoveAll(Build(nums), val)));
            Assert.Equal(nums.Sum(), SinglyLinkedLists.Sum(Build(nums)));
            Assert.Equal(nums.Length, SinglyLinkedListsMistakes.Detach(Build(nums)));
        }
    }

    [Fact]
    public void Cac_loi_hay_gap()
    {
        var node = new ListNode(9);
        SinglyLinkedListsMistakes.AttachWrong(Build(1, 2), node);
        Assert.Same(node, node.next);

        ListNode head = Build(1, 2);
        SinglyLinkedListsMistakes.Attach(head, new ListNode(9));
        Assert.Equal([1, 9, 2], Read(head));

        Assert.Equal(1, SinglyLinkedListsMistakes.DetachWrong(Build(1, 2, 3)));
        Assert.Equal(99, SinglyLinkedListsMistakes.CopyWrong(Build(1, 2)));
        Assert.Equal(1, SinglyLinkedListsMistakes.CopyRight(Build(1, 2)));
    }
}

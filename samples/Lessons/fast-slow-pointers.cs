#nullable disable
namespace Lessons;

public static class FastSlowPointers
{
    #region middle
    public static ListNode Middle(ListNode head)
    {
        ListNode slow = head, fast = head; //# init
        while (fast != null && fast.next != null)
        {
            slow = slow.next;
            fast = fast.next.next; //# move
        }
        return slow; //# done
    }
    #endregion
}

public static class FastSlowPointersMistakes
{
    public static ListNode CheckWrong(ListNode head)
    {
        ListNode slow = head, fast = head;
        #region check-wrong
        // số nút chẵn: fast là null mà vẫn hỏi fast.next
        while (fast.next != null && fast != null)
        {
            slow = slow.next;
            fast = fast.next.next;
        }
        #endregion
        return slow;
    }

    public static ListNode CheckRight(ListNode head)
    {
        ListNode slow = head, fast = head;
        #region check-right
        // fast là null thì && dừng ngay, không hỏi tiếp
        while (fast != null && fast.next != null)
        {
            slow = slow.next;
            fast = fast.next.next;
        }
        #endregion
        return slow;
    }

    public static ListNode SecondMiddle(ListNode head)
    {
        #region start-second
        // 1, 2, 3, 4: dừng ở 3
        ListNode slow = head, fast = head;
        #endregion
        return Run(slow, fast);
    }

    public static ListNode FirstMiddle(ListNode head)
    {
        #region start-first
        // 1, 2, 3, 4: dừng ở 2 (danh sách không rỗng)
        ListNode slow = head, fast = head.next;
        #endregion
        return Run(slow, fast);
    }

    private static ListNode Run(ListNode slow, ListNode fast)
    {
        while (fast != null && fast.next != null)
        {
            slow = slow.next;
            fast = fast.next.next;
        }
        return slow;
    }
}

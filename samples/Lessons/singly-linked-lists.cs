#nullable disable
namespace Lessons;

#region node
public class ListNode
{
    public int val;
    public ListNode next;

    public ListNode(int val = 0, ListNode next = null)
    {
        this.val = val;
        this.next = next;
    }
}
#endregion

public static class SinglyLinkedLists
{
    public static int Sum(ListNode head)
    {
        #region walk
        int sum = 0;
        for (ListNode cur = head; cur != null; cur = cur.next)
            sum += cur.val;
        #endregion
        return sum;
    }

    #region insert
    // giả sử 0 <= k <= độ dài danh sách
    public static ListNode Insert(ListNode head, int k, int x)
    {
        var dummy = new ListNode(0, head); //# init
        ListNode prev = dummy;
        for (int i = 0; i < k; i++)
            prev = prev.next; //# walk

        var node = new ListNode(x); //# create
        node.next = prev.next; //# link
        prev.next = node; //# attach
        return dummy.next; //# done
    }
    #endregion

    #region remove
    public static ListNode RemoveAll(ListNode head, int val)
    {
        var dummy = new ListNode(0, head); //# init
        ListNode cur = dummy;
        while (cur.next != null)
        {
            if (cur.next.val == val)
                cur.next = cur.next.next; //# remove
            else
                cur = cur.next; //# move
        }
        return dummy.next; //# done
    }
    #endregion
}

public static class SinglyLinkedListsMistakes
{
    public static void AttachWrong(ListNode prev, ListNode node)
    {
        #region order-wrong
        prev.next = node;
        // prev.next giờ là node: node trỏ vào chính nó
        node.next = prev.next;
        #endregion
    }

    public static void Attach(ListNode prev, ListNode node)
    {
        #region order-right
        // nối phần đuôi trước, rồi mới cắt
        node.next = prev.next;
        prev.next = node;
        #endregion
    }

    public static int DetachWrong(ListNode head)
    {
        int count = 0;
        ListNode cur = head;
        #region save-wrong
        while (cur != null)
        {
            cur.next = null;
            // luôn là null: dừng sau nút đầu tiên
            cur = cur.next;
            count++;
        }
        #endregion
        return count;
    }

    public static int Detach(ListNode head)
    {
        int count = 0;
        ListNode cur = head;
        #region save-right
        while (cur != null)
        {
            // cất đường đi tiếp trước khi cắt
            ListNode next = cur.next;
            cur.next = null;
            cur = next;
            count++;
        }
        #endregion
        return count;
    }

    public static int CopyWrong(ListNode head)
    {
        #region copy-wrong
        // hai biến cùng trỏ tới một nút
        ListNode copy = head;
        copy.val = 99;
        #endregion
        return head.val;
    }

    public static int CopyRight(ListNode head)
    {
        #region copy-right
        // tạo hẳn một nút mới
        var copy = new ListNode(head.val, head.next);
        copy.val = 99;
        #endregion
        return head.val;
    }
}

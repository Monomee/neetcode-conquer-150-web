#nullable disable
namespace Lessons;

public class DNode(string text = "")
{
    public string text = text;
    public DNode prev, next;
}

public static class DoublyLinkedLists
{
    #region links
    // hai nút canh ở hai đầu nên prev và next không bao giờ null
    public static void Remove(DNode node)
    {
        node.prev.next = node.next; //# skip-next
        node.next.prev = node.prev; //# skip-prev
    }

    public static void InsertAfter(DNode at, DNode node)
    {
        node.prev = at; //# own-prev
        node.next = at.next; //# own-next
        at.next.prev = node; //# back
        at.next = node; //# front
    }
    #endregion
}

#region browser
public class Browser
{
    private class Page(string url)
    {
        public string url = url;
        public Page prev, next;
    }

    private Page current;

    public Browser(string home) => current = new Page(home);
    public string Url => current.url;

    public void Visit(string url)
    {
        // gán đè current.next: các trang phía trước bị bỏ
        var page = new Page(url) { prev = current };
        current.next = page;
        current = page; //# visit
    }

    public void Back()
    {
        if (current.prev != null)
            current = current.prev; //# back
    }

    public void Forward()
    {
        if (current.next != null)
            current = current.next; //# forward
    }
}
#endregion

public static class DoublyLinkedListsMistakes
{
    public static void InsertWrong(DNode at, DNode node)
    {
        #region order-wrong
        node.prev = at;
        at.next = node;
        // at.next đã là node: mất dấu phần phía sau
        node.next = at.next;
        at.next.prev = node;
        #endregion
    }

    public static void InsertRight(DNode at, DNode node)
    {
        #region order-right
        // hai mũi tên của nút mới trước
        node.prev = at;
        node.next = at.next;
        // rồi mới sửa hai nút hàng xóm
        at.next.prev = node;
        at.next = node;
        #endregion
    }

    public static LinkedList<int> RemoveByValue(LinkedList<int> list, int x)
    {
        #region remove-wrong
        // dò từ đầu để tìm x: O(n)
        list.Remove(x);
        #endregion
        return list;
    }

    public static LinkedList<int> RemoveByNode(int x)
    {
        var list = new LinkedList<int>([1, 2, 3]);
        #region remove-right
        // cất lại nút lúc thêm vào
        LinkedListNode<int> node = list.AddLast(x);
        // cầm sẵn nút nên gỡ ra là O(1)
        list.Remove(node);
        #endregion
        return list;
    }
}

#nullable disable
using Lessons;

namespace Tests;

public class DoublyLinkedListsTests
{
    private static (DNode head, DNode tail) Empty()
    {
        DNode head = new(), tail = new();
        head.next = tail;
        tail.prev = head;
        return (head, tail);
    }

    private static List<string> Forward(DNode head, DNode tail)
    {
        var result = new List<string>();
        for (DNode cur = head.next; cur != tail; cur = cur.next) result.Add(cur.text);
        return result;
    }

    private static List<string> Backward(DNode head, DNode tail)
    {
        var result = new List<string>();
        for (DNode cur = tail.prev; cur != head; cur = cur.prev) result.Add(cur.text);
        return result;
    }

    [Fact]
    public void Chen_va_xoa_ngau_nhien_doc_xuoi_nguoc_deu_dung()
    {
        var random = new Random(1);
        var (head, tail) = Empty();
        var expected = new List<string>();
        for (int round = 0; round < 1000; round++)
        {
            int at = random.Next(expected.Count + 1);
            DNode cur = head;
            for (int i = 0; i < at; i++) cur = cur.next;
            if (at > 0 && random.Next(2) == 0)
            {
                DoublyLinkedLists.Remove(cur);
                expected.RemoveAt(at - 1);
            }
            else
            {
                DoublyLinkedLists.InsertAfter(cur, new DNode(round.ToString()));
                expected.Insert(at, round.ToString());
            }
            Assert.Equal(expected, Forward(head, tail));
            Assert.Equal(Enumerable.Reverse(expected), Backward(head, tail));
        }
    }

    [Fact]
    public void Lich_su_trinh_duyet()
    {
        var browser = new Browser("a");
        browser.Back();
        Assert.Equal("a", browser.Url);
        browser.Visit("b");
        browser.Visit("c");
        browser.Back();
        Assert.Equal("b", browser.Url);
        browser.Forward();
        browser.Forward();
        Assert.Equal("c", browser.Url);
        browser.Back();
        browser.Visit("d");
        browser.Forward(); // c đã bị bỏ
        Assert.Equal("d", browser.Url);
        browser.Back();
        Assert.Equal("b", browser.Url);
    }

    [Fact]
    public void Cac_loi_hay_gap()
    {
        var (head, tail) = Empty();
        var node = new DNode("x");
        DoublyLinkedListsMistakes.InsertWrong(head, node);
        Assert.Same(node, node.next);

        (head, tail) = Empty();
        DoublyLinkedListsMistakes.InsertRight(head, new DNode("x"));
        Assert.Equal(["x"], Backward(head, tail));

        Assert.Equal([1, 3], DoublyLinkedListsMistakes.RemoveByValue(new([1, 2, 3]), 2));
        Assert.Equal([1, 2, 3], DoublyLinkedListsMistakes.RemoveByNode(9));
    }
}

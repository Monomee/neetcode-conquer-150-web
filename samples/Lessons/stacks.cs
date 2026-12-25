namespace Lessons;

public static class Stacks
{
    public static (int Top, int Gone, int Left) Basics()
    {
        #region basics
        var plates = new Stack<int>();
        plates.Push(10);
        plates.Push(20); //# push
        int top = plates.Peek(); //# peek
        int gone = plates.Pop(); //# pop
        int left = plates.Count;
        #endregion
        return (top, gone, left);
    }

    #region remove-pairs
    public static string RemovePairs(string s)
    {
        var stack = new Stack<char>(); //# init
        foreach (char c in s)
        {
            if (stack.Count > 0 && stack.Peek() == c) //# compare
                stack.Pop(); //# pop
            else
                stack.Push(c); //# push
        }
        // ToArray đi từ đỉnh xuống đáy, nên phải đảo lại
        char[] left = stack.ToArray();
        Array.Reverse(left);
        return new string(left); //# done
    }
    #endregion
}

#region editor
public class Editor
{
    private readonly Stack<string> history = new();
    public string Text { get; private set; } = "";

    public void Type(string more)
    {
        // cất bản cũ trước khi sửa
        history.Push(Text);
        Text += more;
    }

    public void Undo()
    {
        if (history.TryPop(out string? before))
            Text = before;
    }
}
#endregion

public static class StacksMistakes
{
    public static string BackWrong(Stack<string> screens)
    {
        #region pop-empty-wrong
        // hết màn hình thì InvalidOperationException
        string closed = screens.Pop();
        #endregion
        return closed;
    }

    public static string Back(Stack<string> screens)
    {
        #region pop-empty-right
        // false khi rỗng, không ném lỗi
        if (!screens.TryPop(out string? closed))
            closed = "không còn gì để đóng";
        #endregion
        return closed;
    }

    public static string SpellWrong(string s)
    {
        #region order-wrong
        var letters = new Stack<char>(s);
        // "abc" thành "cba"
        string text = new string(letters.ToArray());
        #endregion
        return text;
    }

    public static string Spell(string s)
    {
        #region order-right
        var letters = new Stack<char>(s);
        char[] fromTop = letters.ToArray();
        Array.Reverse(fromTop);
        string text = new string(fromTop);
        #endregion
        return text;
    }

    public static int CloseAllWrong(Stack<string> screens)
    {
        int closed = 0;
        #region clear-wrong
        // sửa stack khi foreach đang duyệt nó
        foreach (string screen in screens)
        {
            screens.Pop();
            closed++;
        }
        #endregion
        return closed;
    }

    public static int CloseAll(Stack<string> screens)
    {
        int closed = 0;
        #region clear-right
        while (screens.Count > 0)
        {
            screens.Pop();
            closed++;
        }
        #endregion
        return closed;
    }
}

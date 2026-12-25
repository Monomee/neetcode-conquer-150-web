using System.Text;

namespace Lessons;

public static class SubsetsLesson
{
    #region binary-strings
    // mọi chuỗi gồm 0 và 1, dài đúng n
    public static List<string> BinaryStrings(int n)
    {
        var result = new List<string>();
        var path = new StringBuilder();

        void Build()
        {
            if (path.Length == n)
            {
                result.Add(path.ToString()); //# leaf
                return;
            }
            path.Append('0'); //# zero
            Build();
            path.Length--;    // trả lại //# undo
            path.Append('1'); //# one
            Build();
            path.Length--;    // trả lại
        }

        Build();
        return result; //# done
    }
    #endregion
}

public static class SubsetsMistakes
{
    public static List<string> UndoWrong(int n)
    {
        var result = new List<string>();
        var path = new StringBuilder();
        void Build()
        {
            if (path.Length >= n)
            {
                result.Add(path.ToString());
                return;
            }
            #region undo-wrong
            // số 0 vẫn nằm lại khi sang nhánh 1
            path.Append('0');
            Build();
            path.Append('1');
            Build();
            path.Length--;
            #endregion
        }
        Build();
        return result;
    }

    public static List<string> UndoRight(int n)
    {
        var result = new List<string>();
        var path = new StringBuilder();
        void Build()
        {
            if (path.Length >= n)
            {
                result.Add(path.ToString());
                return;
            }
            #region undo-right
            path.Append('0');
            Build();
            path.Length--; // về như trước khi chọn 0
            path.Append('1');
            Build();
            path.Length--;
            #endregion
        }
        Build();
        return result;
    }
}

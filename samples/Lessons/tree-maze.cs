#nullable disable
namespace Lessons;

public static class TreeMaze
{
    #region maze
    // tìm đường từ gốc tới một lá, không được bước vào nút 0
    public static bool FindExit(TreeNode node, List<int> path)
    {
        if (node == null || node.val == 0) return false; //# wall
        path.Add(node.val); // chọn //# choose
        if (node.left == null && node.right == null)
            return true; //# exit
        if (FindExit(node.left, path)) return true;
        if (FindExit(node.right, path)) return true;
        path.RemoveAt(path.Count - 1); // bỏ chọn //# undo
        return false;
    }
    #endregion

    #region all-paths
    // mọi đường từ gốc tới lá có tổng bằng target
    public static List<List<int>> AllPaths(TreeNode root, int target)
    {
        var result = new List<List<int>>();
        var path = new List<int>();

        void Visit(TreeNode node, int rest)
        {
            if (node == null) return;
            path.Add(node.val); // chọn //# choose
            rest -= node.val;
            if (node.left == null && node.right == null && rest == 0)
                result.Add(new List<int>(path)); // chép ra //# copy
            Visit(node.left, rest);
            Visit(node.right, rest);
            path.RemoveAt(path.Count - 1); // bỏ chọn //# undo
        }

        Visit(root, target);
        return result; //# done
    }
    #endregion
}

public static class TreeMazeMistakes
{
    public static List<List<int>> CopyWrong(TreeNode root)
    {
        var result = new List<List<int>>();
        var path = new List<int>();
        void Visit(TreeNode node)
        {
            if (node == null) return;
            path.Add(node.val);
            #region copy-wrong
            // mọi kết quả cùng trỏ vào một List
            if (node.left == null && node.right == null)
                result.Add(path);
            #endregion
            Visit(node.left);
            Visit(node.right);
            path.RemoveAt(path.Count - 1);
        }
        Visit(root);
        return result;
    }

    public static List<List<int>> CopyRight(TreeNode root)
    {
        var result = new List<List<int>>();
        var path = new List<int>();
        void Visit(TreeNode node)
        {
            if (node == null) return;
            path.Add(node.val);
            #region copy-right
            // chụp lại path ở đúng thời điểm này
            if (node.left == null && node.right == null)
                result.Add(new List<int>(path));
            #endregion
            Visit(node.left);
            Visit(node.right);
            path.RemoveAt(path.Count - 1);
        }
        Visit(root);
        return result;
    }

    public static List<List<int>> ReturnWrong(TreeNode root)
    {
        var result = new List<List<int>>();
        var path = new List<int>();
        void Visit(TreeNode node)
        {
            #region return-wrong
            if (node == null) return;
            path.Add(node.val);
            if (node.left == null && node.right == null)
            {
                result.Add(new List<int>(path));
                return; // thoát mà chưa trả lại
            }
            #endregion
            Visit(node.left);
            Visit(node.right);
            path.RemoveAt(path.Count - 1);
        }
        Visit(root);
        return result;
    }

    public static List<List<int>> ReturnRight(TreeNode root)
    {
        var result = new List<List<int>>();
        var path = new List<int>();
        void Visit(TreeNode node)
        {
            #region return-right
            if (node == null) return;
            path.Add(node.val);
            if (node.left == null && node.right == null)
                result.Add(new List<int>(path));
            // đi tiếp: hai lời gọi với null về ngay
            #endregion
            Visit(node.left);
            Visit(node.right);
            path.RemoveAt(path.Count - 1);
        }
        Visit(root);
        return result;
    }
}

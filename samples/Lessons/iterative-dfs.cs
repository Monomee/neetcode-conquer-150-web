#nullable disable
namespace Lessons;

public static class IterativeDfs
{
    #region inorder
    public static List<int> Inorder(TreeNode root)
    {
        var result = new List<int>();
        var stack = new Stack<TreeNode>();
        TreeNode node = root; //# start
        while (node != null || stack.Count > 0)
        {
            while (node != null)
            {
                stack.Push(node); // để dành, lát quay lại //# push
                node = node.left;
            }
            node = stack.Pop(); //# pop
            result.Add(node.val);
            node = node.right; //# right
        }
        return result; //# done
    }
    #endregion

    #region preorder
    public static List<int> Preorder(TreeNode root)
    {
        var result = new List<int>();
        var stack = new Stack<TreeNode>();
        if (root != null) stack.Push(root); //# start
        while (stack.Count > 0)
        {
            TreeNode node = stack.Pop();
            result.Add(node.val); //# pop
            if (node.right != null) stack.Push(node.right);
            if (node.left != null) stack.Push(node.left); //# push
        }
        return result; //# done
    }
    #endregion
}

public static class IterativeDfsMistakes
{
    public static List<int> OrderWrong(TreeNode root)
    {
        var result = new List<int>();
        var stack = new Stack<TreeNode>([root]);
        while (stack.Count > 0)
        {
            TreeNode node = stack.Pop();
            result.Add(node.val);
            #region order-wrong
            // phải vào sau nên ra trước
            if (node.left != null) stack.Push(node.left);
            if (node.right != null) stack.Push(node.right);
            #endregion
        }
        return result;
    }

    public static List<int> OrderRight(TreeNode root)
    {
        var result = new List<int>();
        var stack = new Stack<TreeNode>([root]);
        while (stack.Count > 0)
        {
            TreeNode node = stack.Pop();
            result.Add(node.val);
            #region order-right
            // trái vào sau nên ra trước
            if (node.right != null) stack.Push(node.right);
            if (node.left != null) stack.Push(node.left);
            #endregion
        }
        return result;
    }

    public static List<int> LoopWrong(TreeNode root)
    {
        var result = new List<int>();
        var stack = new Stack<TreeNode>();
        TreeNode node = root;
        #region loop-wrong
        // lúc bắt đầu stack rỗng: không chạy vòng nào
        while (stack.Count > 0)
        #endregion
        {
            for (; node != null; node = node.left) stack.Push(node);
            node = stack.Pop();
            result.Add(node.val);
            node = node.right;
        }
        return result;
    }

    public static List<int> LoopRight(TreeNode root)
    {
        var result = new List<int>();
        var stack = new Stack<TreeNode>();
        TreeNode node = root;
        #region loop-right
        // còn nút đang đứng, hoặc còn nút để dành
        while (node != null || stack.Count > 0)
        #endregion
        {
            for (; node != null; node = node.left) stack.Push(node);
            node = stack.Pop();
            result.Add(node.val);
            node = node.right;
        }
        return result;
    }
}

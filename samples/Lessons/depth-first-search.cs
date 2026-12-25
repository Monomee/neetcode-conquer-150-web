#nullable disable
namespace Lessons;

public static class DepthFirstSearch
{
    #region orders
    public static void Walk(TreeNode node)
    {
        if (node == null) return;
        // ghi ở đây là duyệt trước: preorder //# pre
        Walk(node.left);
        // ghi ở đây là duyệt giữa: inorder //# in
        Walk(node.right);
        // ghi ở đây là duyệt sau: postorder //# post
    }
    #endregion

    public static List<int>[] Orders(TreeNode root)
    {
        List<int> pre = [], mid = [], post = [];
        void Visit(TreeNode node)
        {
            if (node == null) return;
            pre.Add(node.val);
            Visit(node.left);
            mid.Add(node.val);
            Visit(node.right);
            post.Add(node.val);
        }
        Visit(root);
        return [pre, mid, post];
    }

    #region path-sum
    // có đường nào từ gốc tới một lá mà tổng bằng target?
    public static bool HasPathSum(TreeNode node, int target)
    {
        if (node == null) return false; //# null
        int rest = target - node.val; //# take
        if (node.left == null && node.right == null)
            return rest == 0; //# leaf
        return HasPathSum(node.left, rest)
            || HasPathSum(node.right, rest); //# answer
    }
    #endregion

    #region tree-sum
    // mỗi nút trả lên tổng của cả cây con
    public static int TreeSum(TreeNode node)
    {
        if (node == null) return 0;
        int left = TreeSum(node.left);
        int right = TreeSum(node.right);
        return node.val + left + right;
    }
    #endregion
}

public static class DepthFirstSearchMistakes
{
    public static bool LeafWrong(TreeNode node, int target)
    {
        #region leaf-wrong
        // nút có một con: phía null cũng được tính
        if (node == null) return target == 0;
        int rest = target - node.val;
        return LeafWrong(node.left, rest)
            || LeafWrong(node.right, rest);
        #endregion
    }

    public static bool LeafRight(TreeNode node, int target)
    {
        #region leaf-right
        if (node == null) return false;
        int rest = target - node.val;
        // chỉ kết luận ở lá thật
        if (node.left == null && node.right == null)
            return rest == 0;
        return LeafRight(node.left, rest)
            || LeafRight(node.right, rest);
        #endregion
    }

    #region shared-wrong
    private static int total;

    public static int CountWrong(TreeNode node)
    {
        // gọi lần hai thì cộng tiếp vào số cũ
        if (node == null) return total;
        total++;
        CountWrong(node.left);
        return CountWrong(node.right);
    }
    #endregion

    #region shared-right
    public static int Count(TreeNode root)
    {
        int total = 0;
        void Visit(TreeNode node)
        {
            if (node == null) return;
            total++;
            Visit(node.left);
            Visit(node.right);
        }
        Visit(root);
        return total;
    }
    #endregion
}

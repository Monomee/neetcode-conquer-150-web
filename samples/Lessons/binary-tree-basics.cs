#nullable disable
namespace Lessons;

#region node
public class TreeNode
{
    public int val;
    public TreeNode left, right;

    public TreeNode(int val = 0, TreeNode left = null, TreeNode right = null)
    {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}
#endregion

public static class BinaryTreeBasics
{
    #region count-leaves
    public static int CountLeaves(TreeNode node)
    {
        if (node == null) return 0; //# null
        if (node.left == null && node.right == null)
            return 1; //# leaf
        return CountLeaves(node.left)
            + CountLeaves(node.right); //# add
    }
    #endregion

    #region left-leaves
    public static int SumLeftLeaves(TreeNode node, bool isLeft = false)
    {
        if (node == null) return 0;
        if (node.left == null && node.right == null)
            return isLeft ? node.val : 0;
        return SumLeftLeaves(node.left, true)
            + SumLeftLeaves(node.right, false);
    }
    #endregion
}

public static class BinaryTreeBasicsMistakes
{
    public static int LeavesWrong(TreeNode node)
    {
        #region null-wrong
        // nút chỉ có một con: con kia là null
        if (node.left == null && node.right == null)
            return 1;
        return LeavesWrong(node.left)
            + LeavesWrong(node.right);
        #endregion
    }

    public static int LeavesRight(TreeNode node)
    {
        #region null-right
        // hỏi null trước mọi thứ khác
        if (node == null) return 0;
        if (node.left == null && node.right == null)
            return 1;
        return LeavesRight(node.left)
            + LeavesRight(node.right);
        #endregion
    }

    public static int HalfWrong(TreeNode node)
    {
        #region half-wrong
        if (node == null) return 0;
        // thiếu một con cũng bị coi là lá
        if (node.left == null || node.right == null)
            return 1;
        return HalfWrong(node.left) + HalfWrong(node.right);
        #endregion
    }

    public static int HalfRight(TreeNode node)
    {
        #region half-right
        if (node == null) return 0;
        // lá là nút không có con nào
        if (node.left == null && node.right == null)
            return 1;
        return HalfRight(node.left) + HalfRight(node.right);
        #endregion
    }
}

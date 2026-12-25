#nullable disable
namespace Lessons;

public static class BstInsertRemove
{
    #region search
    public static TreeNode Search(TreeNode node, int val)
    {
        while (node != null && node.val != val)
            node = val < node.val ? node.left : node.right;
        return node; // null nếu không có
    }
    #endregion

    #region insert
    // trả về gốc của cây con sau khi chèn
    public static TreeNode Insert(TreeNode node, int val)
    {
        if (node == null) return new TreeNode(val); //# empty
        if (val < node.val)
            node.left = Insert(node.left, val); //# left
        else if (val > node.val)
            node.right = Insert(node.right, val); //# right
        return node; // đã có sẵn thì không thêm //# same
    }
    #endregion

    #region remove
    // trả về gốc của cây con sau khi xóa
    public static TreeNode Remove(TreeNode node, int val)
    {
        if (node == null) return null; //# empty
        if (val < node.val)
            node.left = Remove(node.left, val); //# left
        else if (val > node.val)
            node.right = Remove(node.right, val); //# right
        else if (node.left == null) return node.right; //# no-left
        else if (node.right == null) return node.left; //# no-right
        else
        {
            TreeNode next = node.right;
            while (next.left != null) next = next.left; //# next
            node.val = next.val; //# copy
            node.right = Remove(node.right, next.val); //# again
        }
        return node; //# done
    }
    #endregion
}

public static class BstInsertRemoveMistakes
{
    public static TreeNode LostWrong(TreeNode node, int val)
    {
        #region lost-wrong
        if (node == null) return new TreeNode(val);
        // nút mới được tạo ra rồi bị bỏ quên
        if (val < node.val) LostWrong(node.left, val);
        else LostWrong(node.right, val);
        return node;
        #endregion
    }

    public static TreeNode LostRight(TreeNode node, int val)
    {
        #region lost-right
        if (node == null) return new TreeNode(val);
        // nối kết quả trở lại vào cha
        if (val < node.val) node.left = LostRight(node.left, val);
        else node.right = LostRight(node.right, val);
        return node;
        #endregion
    }
}

#nullable disable
using Lessons;

namespace Tests;

public static class Trees
{
    /// <summary>Dựng cây từ dạng mảng của đề, ví dụ [1, 2, 3, null, 4].</summary>
    public static TreeNode Build(params int?[] values)
    {
        if (values.Length == 0 || values[0] == null) return null;
        var root = new TreeNode(values[0].Value);
        var queue = new Queue<TreeNode>([root]);
        for (int i = 1; i < values.Length; i += 2)
        {
            TreeNode node = queue.Dequeue();
            if (values[i] is int a) queue.Enqueue(node.left = new TreeNode(a));
            if (i + 1 < values.Length && values[i + 1] is int b) queue.Enqueue(node.right = new TreeNode(b));
        }
        return root;
    }

    public static TreeNode Random(Random random, int size)
    {
        if (size == 0) return null;
        int left = random.Next(size);
        return new TreeNode(random.Next(-9, 10), Random(random, left), Random(random, size - 1 - left));
    }

    public static IEnumerable<(TreeNode node, TreeNode parent)> All(TreeNode node, TreeNode parent = null) =>
        node == null ? [] : [(node, parent), .. All(node.left, node), .. All(node.right, node)];
}

public class BinaryTreeBasicsTests
{
    [Fact]
    public void Dem_la_va_tong_la_trai()
    {
        var random = new Random(1);
        for (int round = 0; round < 300; round++)
        {
            TreeNode root = Trees.Random(random, random.Next(12));
            var leaves = Trees.All(root).Where(x => x.node.left == null && x.node.right == null).ToList();
            Assert.Equal(leaves.Count, BinaryTreeBasics.CountLeaves(root));
            Assert.Equal(leaves.Count, BinaryTreeBasicsMistakes.LeavesRight(root));
            Assert.Equal(leaves.Count, BinaryTreeBasicsMistakes.HalfRight(root));
            Assert.Equal(
                leaves.Where(x => x.parent != null && x.parent.left == x.node).Sum(x => x.node.val),
                BinaryTreeBasics.SumLeftLeaves(root));
        }
    }

    [Fact]
    public void Cac_loi_hay_gap()
    {
        TreeNode root = Trees.Build(1, 2, 3, null, 4); // nút 2 chỉ có con phải
        Assert.Throws<NullReferenceException>(() => BinaryTreeBasicsMistakes.LeavesWrong(root));
        Assert.Equal(2, BinaryTreeBasicsMistakes.LeavesRight(root));

        TreeNode bent = Trees.Build(1, 2, null, 3, 4); // hai lá, nhưng gốc chỉ có một con
        Assert.Equal(1, BinaryTreeBasicsMistakes.HalfWrong(bent));
        Assert.Equal(2, BinaryTreeBasicsMistakes.HalfRight(bent));
    }
}

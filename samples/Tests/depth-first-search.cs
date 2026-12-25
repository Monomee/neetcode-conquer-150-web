#nullable disable
using Lessons;

namespace Tests;

public class DepthFirstSearchTests
{
    private static IEnumerable<int> PathSums(TreeNode node, int sum = 0)
    {
        if (node == null) return [];
        sum += node.val;
        return node.left == null && node.right == null
            ? [sum]
            : PathSums(node.left, sum).Concat(PathSums(node.right, sum));
    }

    [Fact]
    public void Duong_di_va_tong_cay()
    {
        var random = new Random(1);
        for (int round = 0; round < 500; round++)
        {
            TreeNode root = Trees.Random(random, random.Next(10));
            int target = random.Next(-9, 10);
            bool expected = PathSums(root).Contains(target);
            Assert.Equal(expected, DepthFirstSearch.HasPathSum(root, target));
            Assert.Equal(expected, DepthFirstSearchMistakes.LeafRight(root, target));
            Assert.Equal(Trees.All(root).Sum(x => x.node.val), DepthFirstSearch.TreeSum(root));
            Assert.Equal(Trees.All(root).Count(), DepthFirstSearchMistakes.Count(root));
            DepthFirstSearch.Walk(root);
        }
    }

    [Fact]
    public void Ba_kieu_duyet()
    {
        var orders = DepthFirstSearch.Orders(Trees.Build(4, 2, 6, 1, 3));
        Assert.Equal([4, 2, 1, 3, 6], orders[0]);
        Assert.Equal([1, 2, 3, 4, 6], orders[1]);
        Assert.Equal([1, 3, 2, 6, 4], orders[2]);
    }

    [Fact]
    public void Cac_loi_hay_gap()
    {
        TreeNode root = Trees.Build(1, 2); // đường duy nhất là 1 → 2, tổng 3
        Assert.True(DepthFirstSearchMistakes.LeafWrong(root, 1));
        Assert.False(DepthFirstSearchMistakes.LeafRight(root, 1));

        Assert.Equal(2, DepthFirstSearchMistakes.CountWrong(root));
        Assert.Equal(4, DepthFirstSearchMistakes.CountWrong(root));
    }
}

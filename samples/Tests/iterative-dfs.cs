#nullable disable
using Lessons;

namespace Tests;

public class IterativeDfsTests
{
    [Fact]
    public void Khop_ban_de_quy()
    {
        var random = new Random(1);
        for (int round = 0; round < 300; round++)
        {
            TreeNode root = Trees.Random(random, random.Next(12));
            var orders = DepthFirstSearch.Orders(root);
            Assert.Equal(orders[0], IterativeDfs.Preorder(root));
            Assert.Equal(orders[1], IterativeDfs.Inorder(root));
            Assert.Equal(orders[1], IterativeDfsMistakes.LoopRight(root));
            if (root != null) Assert.Equal(orders[0], IterativeDfsMistakes.OrderRight(root));
        }
    }

    [Fact]
    public void Cac_loi_hay_gap()
    {
        TreeNode root = Trees.Build(1, 2, 3);
        Assert.Equal([1, 3, 2], IterativeDfsMistakes.OrderWrong(root));
        Assert.Empty(IterativeDfsMistakes.LoopWrong(root));
    }

    [Fact]
    public void Khong_tran_stack_voi_cay_rat_lech()
    {
        TreeNode root = null;
        for (int i = 0; i < 1_000_000; i++) root = new TreeNode(i, root);
        Assert.Equal(1_000_000, IterativeDfs.Inorder(root).Count);
    }
}

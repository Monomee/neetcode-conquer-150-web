#nullable disable
using Lessons;

namespace Tests;

public class BreadthFirstSearchTests
{
    private static IEnumerable<(TreeNode node, int depth)> WithDepth(TreeNode node, int depth = 1) =>
        node == null ? [] : [(node, depth), .. WithDepth(node.left, depth + 1), .. WithDepth(node.right, depth + 1)];

    [Fact]
    public void Trung_binh_tang_va_do_sau_nho_nhat()
    {
        var random = new Random(1);
        for (int round = 0; round < 300; round++)
        {
            TreeNode root = Trees.Random(random, random.Next(12));
            var all = WithDepth(root).ToList();
            var expected = all.GroupBy(x => x.depth).OrderBy(g => g.Key).Select(g => g.Average(x => x.node.val));
            Assert.Equal(expected, BreadthFirstSearch.AverageOfLevels(root));
            var leaves = all.Where(x => x.node.left == null && x.node.right == null).Select(x => x.depth);
            Assert.Equal(leaves.DefaultIfEmpty(0).Min(), BreadthFirstSearch.MinDepth(root));
            if (root != null)
                Assert.Equal(
                    all.GroupBy(x => x.depth).OrderBy(g => g.Key).Select(g => g.Sum(x => x.node.val)),
                    BreadthFirstSearchMistakes.SumsRight(root));
        }
    }

    [Fact]
    public void Cac_loi_hay_gap()
    {
        TreeNode root = Trees.Build(1, 2, 3, 4, 5, 6, 7);
        Assert.Equal([1, 5, 22], BreadthFirstSearchMistakes.SumsRight(root));
        Assert.Equal([10, 11, 7], BreadthFirstSearchMistakes.SumsWrong(root));
        Assert.Equal(3, BreadthFirstSearchMistakes.AverageWrong(7, 2));
        Assert.Equal(3.5, BreadthFirstSearchMistakes.AverageRight(7, 2));
    }
}

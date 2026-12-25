#nullable disable
using Lessons;

namespace Tests;

public class TreeMazeTests
{
    private static List<List<int>> Paths(TreeNode node, List<int> before = null)
    {
        if (node == null) return [];
        List<int> path = [.. before ?? [], node.val];
        return node.left == null && node.right == null ? [path] : [.. Paths(node.left, path), .. Paths(node.right, path)];
    }

    [Fact]
    public void Moi_duong_va_duong_thoat()
    {
        var random = new Random(1);
        for (int round = 0; round < 500; round++)
        {
            TreeNode root = Trees.Random(random, random.Next(10));
            foreach (var (node, _) in Trees.All(root)) node.val = random.Next(4);
            var all = Paths(root);
            int target = random.Next(8);
            Assert.Equal(all.Where(path => path.Sum() == target), TreeMaze.AllPaths(root, target));
            Assert.Equal(all, TreeMazeMistakes.CopyRight(root));
            Assert.Equal(all, TreeMazeMistakes.ReturnRight(root));

            var exit = new List<int>();
            var expected = all.FirstOrDefault(path => !path.Contains(0));
            Assert.Equal(expected != null, TreeMaze.FindExit(root, exit));
            Assert.Equal(expected ?? [], exit);
        }
    }

    [Fact]
    public void Cac_loi_hay_gap()
    {
        TreeNode root = Trees.Build(1, 2, 3);
        Assert.Equal([[], []], TreeMazeMistakes.CopyWrong(root));
        Assert.Equal([[1, 2], [1, 2, 3]], TreeMazeMistakes.ReturnWrong(root));
    }
}

#nullable disable
using Lessons;

namespace Tests;

public class BstInsertRemoveTests
{
    private static IEnumerable<int> Inorder(TreeNode node) =>
        node == null ? [] : [.. Inorder(node.left), node.val, .. Inorder(node.right)];

    [Fact]
    public void Khop_SortedSet_qua_nhieu_thao_tac()
    {
        var random = new Random(1);
        for (int round = 0; round < 50; round++)
        {
            TreeNode root = null;
            var expected = new SortedSet<int>();
            for (int step = 0; step < 60; step++)
            {
                int val = random.Next(15);
                if (random.Next(2) == 0) { root = BstInsertRemove.Insert(root, val); expected.Add(val); }
                else { root = BstInsertRemove.Remove(root, val); expected.Remove(val); }
                Assert.Equal(expected, Inorder(root));
                Assert.Equal(expected.Contains(val), BstInsertRemove.Search(root, val)?.val == val);
            }
        }
    }

    [Fact]
    public void Quen_noi_lai_thi_mat_nut_moi()
    {
        Assert.Equal([5], Inorder(BstInsertRemoveMistakes.LostWrong(new TreeNode(5), 3)));
        Assert.Equal([3, 5], Inorder(BstInsertRemoveMistakes.LostRight(new TreeNode(5), 3)));
    }
}

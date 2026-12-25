#nullable disable
namespace Lessons;

public static class BreadthFirstSearch
{
    #region averages
    // trung bình của mỗi tầng, từ trên xuống
    public static List<double> AverageOfLevels(TreeNode root)
    {
        var result = new List<double>();
        var queue = new Queue<TreeNode>();
        if (root != null) queue.Enqueue(root); //# start
        while (queue.Count > 0)
        {
            int size = queue.Count; // chốt số nút của tầng //# size
            double sum = 0;
            for (int i = 0; i < size; i++)
            {
                TreeNode node = queue.Dequeue(); //# take
                sum += node.val;
                if (node.left != null) queue.Enqueue(node.left);
                if (node.right != null) queue.Enqueue(node.right);
            }
            result.Add(sum / size); //# level
        }
        return result; //# done
    }
    #endregion

    #region min-depth
    // số nút trên đường từ gốc tới lá gần nhất
    public static int MinDepth(TreeNode root)
    {
        if (root == null) return 0; //# empty
        var queue = new Queue<TreeNode>([root]);
        int depth = 1; //# start
        while (true)
        {
            int size = queue.Count;
            for (int i = 0; i < size; i++)
            {
                TreeNode node = queue.Dequeue(); //# take
                if (node.left == null && node.right == null)
                    return depth; //# leaf
                if (node.left != null) queue.Enqueue(node.left);
                if (node.right != null) queue.Enqueue(node.right);
            }
            depth++; //# deeper
        }
    }
    #endregion
}

public static class BreadthFirstSearchMistakes
{
    public static List<int> SumsWrong(TreeNode root)
    {
        var queue = new Queue<TreeNode>([root]);
        var sums = new List<int>();
        while (queue.Count > 0)
        {
            #region size-wrong
            int sum = 0;
            // Count đổi liên tục khi thêm con vào
            for (int i = 0; i < queue.Count; i++)
            {
                TreeNode node = queue.Dequeue();
                sum += node.val;
                if (node.left != null) queue.Enqueue(node.left);
                if (node.right != null) queue.Enqueue(node.right);
            }
            sums.Add(sum);
            #endregion
        }
        return sums;
    }

    public static List<int> SumsRight(TreeNode root)
    {
        var queue = new Queue<TreeNode>([root]);
        var sums = new List<int>();
        while (queue.Count > 0)
        {
            #region size-right
            // chốt trước khi hàng đợi thay đổi
            int sum = 0, size = queue.Count;
            for (int i = 0; i < size; i++)
            {
                TreeNode node = queue.Dequeue();
                sum += node.val;
                if (node.left != null) queue.Enqueue(node.left);
                if (node.right != null) queue.Enqueue(node.right);
            }
            sums.Add(sum);
            #endregion
        }
        return sums;
    }

    public static double AverageWrong(int sum, int size)
    {
        #region divide-wrong
        // int chia int bỏ phần lẻ: 7 / 2 ra 3
        double average = sum / size;
        #endregion
        return average;
    }

    public static double AverageRight(int sum, int size)
    {
        #region divide-right
        // đổi một bên sang double trước khi chia
        double average = (double)sum / size;
        #endregion
        return average;
    }
}

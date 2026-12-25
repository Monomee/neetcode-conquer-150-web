namespace Lessons;

public static class MatrixDfs
{
    #region flood-fill
    private static readonly int[] dr = [1, -1, 0, 0];
    private static readonly int[] dc = [0, 0, 1, -1];

    // tô lại cả vùng cùng màu chứa ô (r, c)
    public static void FloodFill(int[][] image, int r, int c, int color)
    {
        int old = image[r][c]; //# start
        if (old == color) return; //# same
        Paint(r, c);

        void Paint(int row, int col)
        {
            // ngoài lưới, hoặc không cùng màu cũ
            if (row < 0 || row >= image.Length) return;
            if (col < 0 || col >= image[0].Length) return;
            if (image[row][col] != old) return;
            image[row][col] = color; // tô cũng là đánh dấu //# paint
            for (int i = 0; i < 4; i++)
                Paint(row + dr[i], col + dc[i]); //# spread
        }
    } //# done
    #endregion
}

public static class MatrixDfsMistakes
{
    public static bool BoundsWrong(int[][] image, int row, int col, int old)
    {
        #region bounds-wrong
        // đọc ô trước khi biết nó có trong lưới không
        if (image[row][col] != old
            || row < 0 || row >= image.Length
            || col < 0 || col >= image[0].Length) return false;
        #endregion
        return true;
    }

    public static bool BoundsRight(int[][] image, int row, int col, int old)
    {
        #region bounds-right
        // xét biên trước, || dừng ngay khi vế trái đúng
        if (row < 0 || row >= image.Length
            || col < 0 || col >= image[0].Length
            || image[row][col] != old) return false;
        #endregion
        return true;
    }

    public static void SameWrong(int[][] image, int row, int col, int old, int color)
    {
        System.Runtime.CompilerServices.RuntimeHelpers.EnsureSufficientExecutionStack();
        if (!BoundsRight(image, row, col, old)) return;
        #region same-wrong
        // color == old: tô xong ô vẫn mang màu cũ
        // nên hai ô cạnh nhau gọi qua gọi lại mãi
        image[row][col] = color;
        SameWrong(image, row + 1, col, old, color);
        SameWrong(image, row - 1, col, old, color);
        #endregion
    }

    public static void SameRight(int[][] image, int row, int col, int color)
    {
        #region same-right
        // không có gì để tô thì về luôn
        int old = image[row][col];
        if (old == color) return;
        MatrixDfs.FloodFill(image, row, col, color);
        #endregion
    }
}

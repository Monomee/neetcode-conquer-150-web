using Lessons;

namespace Tests;

public class MatrixChainTests
{
    // chọn phép nhân ĐẦU TIÊN thay vì cuối cùng: thử hết mọi thứ tự
    private static int Try(List<int> sizes) =>
        sizes.Count <= 2 ? 0 : Enumerable.Range(1, sizes.Count - 2).Min(i =>
        {
            var rest = new List<int>(sizes);
            rest.RemoveAt(i);
            return sizes[i - 1] * sizes[i] * sizes[i + 1] + Try(rest);
        });

    [Fact]
    public void Khop_cach_thu_moi_thu_tu()
    {
        var random = new Random(1);
        bool wrong = false;
        for (int round = 0; round < 200; round++)
        {
            int[] sizes = [.. Enumerable.Range(0, random.Next(2, 8)).Select(_ => random.Next(1, 10))];
            int expected = Try([.. sizes]);
            Assert.Equal(expected, MatrixChain.MinMultiplications([.. sizes]));
            Assert.Equal(expected, MatrixChainMistakes.OrderRight(sizes));
            wrong |= expected != MatrixChainMistakes.OrderWrong(sizes);
        }
        Assert.True(wrong);
        // số dùng trong bài
        Assert.Equal(7500, MatrixChain.MinMultiplications([10, 100, 5, 50]));
    }
}

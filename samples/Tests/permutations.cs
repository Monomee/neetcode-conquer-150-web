using Lessons;

namespace Tests;

public class PermutationsTests
{
    private static IEnumerable<string> All(string text) =>
        text.Length <= 1 ? [text] : text.SelectMany((c, i) => All(text.Remove(i, 1)).Select(rest => c + rest));

    [Fact]
    public void Khop_cach_loc_moi_thu_tu()
    {
        foreach (string people in new[] { "ABC", "ABCD", "ABCDE" })
        {
            var expected = All(people).Where(row => !row.Contains("AB") && !row.Contains("BA"));
            Assert.Equal(expected, PermutationsLesson.Seat(people, 'A', 'B'));
            Assert.Equal(All(people), PermutationsMistakes.UsedRight(people));
        }
        Assert.Equal(["ACB", "BCA"], PermutationsLesson.Seat("ABC", 'A', 'B'));
    }

    [Fact]
    public void Quen_bo_danh_dau_thi_thieu()
    {
        Assert.Equal(["ABC"], PermutationsMistakes.UsedWrong("ABC"));
    }
}

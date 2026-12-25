using Lessons;

namespace Tests;

public class PalindromesTests
{
    private static bool Mirror(string s) => s.SequenceEqual(s.Reverse());

    [Fact]
    public void No_tu_tam_khop_cach_thu_moi_do_dai()
    {
        var random = new Random(1);
        for (int round = 0; round < 500; round++)
        {
            string s = new([.. Enumerable.Range(0, random.Next(1, 9)).Select(_ => (char)('a' + random.Next(2)))]);
            for (int center = 0; center < 2 * s.Length - 1; center++)
            {
                int l = center / 2, r = (center + 1) / 2;
                int expected = 0;
                for (int i = 0; i < s.Length; i++)
                    for (int length = 1; i + length <= s.Length; length++)
                        if (2 * i + length - 1 == center && Mirror(s.Substring(i, length))) expected = Math.Max(expected, length);
                Assert.Equal(expected, Palindromes.Expand(s, l, r));
                Assert.Equal(expected, PalindromesMistakes.LengthRight(s, l, r));
                Assert.Equal(expected, PalindromesMistakes.BoundsRight(s, l, r));
                Assert.Equal(expected + 2, PalindromesMistakes.LengthWrong(s, l, r));
            }
            Assert.Equal(Mirror(s), Palindromes.IsPalindrome(s, 0, s.Length - 1));
        }
    }

    [Fact]
    public void Doc_ra_ngoai_chuoi() =>
        Assert.Throws<IndexOutOfRangeException>(() => PalindromesMistakes.BoundsWrong("aba", 1, 1));
}

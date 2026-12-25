using Lessons;

namespace Tests;

public class StacksTests
{
    private static string RemovePairsNaive(string s)
    {
        for (int i = 0; i + 1 < s.Length; i++)
            if (s[i] == s[i + 1]) return RemovePairsNaive(s.Remove(i, 2));
        return s;
    }

    [Fact]
    public void Thao_tac_co_ban() => Assert.Equal((20, 20, 1), Stacks.Basics());

    [Theory]
    [InlineData("", "")]
    [InlineData("baac", "bc")]
    [InlineData("abba", "")]
    [InlineData("aaa", "a")]
    public void Xoa_cap_dung_canh(string s, string expected) => Assert.Equal(expected, Stacks.RemovePairs(s));

    [Fact]
    public void Xoa_cap_ngau_nhien()
    {
        var random = new Random(1);
        for (int round = 0; round < 500; round++)
        {
            string s = new(Enumerable.Range(0, random.Next(12)).Select(_ => (char)('a' + random.Next(3))).ToArray());
            Assert.Equal(RemovePairsNaive(s), Stacks.RemovePairs(s));
        }
    }

    [Fact]
    public void Undo_tra_lai_ban_gan_nhat()
    {
        var editor = new Editor();
        editor.Type("xin ");
        editor.Type("chào");
        Assert.Equal("xin chào", editor.Text);
        editor.Undo();
        Assert.Equal("xin ", editor.Text);
        editor.Undo();
        editor.Undo();
        Assert.Equal("", editor.Text);
    }

    [Fact]
    public void Cac_loi_hay_gap()
    {
        Assert.Throws<InvalidOperationException>(() => StacksMistakes.BackWrong(new Stack<string>()));
        Assert.Equal("không còn gì để đóng", StacksMistakes.Back(new Stack<string>()));
        Assert.Equal("Cài đặt", StacksMistakes.Back(new Stack<string>(["Menu", "Cài đặt"])));

        Assert.Equal("cba", StacksMistakes.SpellWrong("abc"));
        Assert.Equal("abc", StacksMistakes.Spell("abc"));

        Assert.Throws<InvalidOperationException>(() => StacksMistakes.CloseAllWrong(new Stack<string>(["a", "b"])));
        Assert.Equal(2, StacksMistakes.CloseAll(new Stack<string>(["a", "b"])));
    }
}

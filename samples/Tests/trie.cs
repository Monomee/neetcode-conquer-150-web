using Lessons;

namespace Tests;

public class TrieTests
{
    private static TrieNode Build(IEnumerable<string> words)
    {
        var root = new TrieNode();
        foreach (string word in words)
        {
            TrieNode node = root;
            foreach (char letter in word)
            {
                node.Children.TryAdd(letter, new TrieNode());
                node = node.Children[letter];
            }
            node.IsWord = true;
        }
        return root;
    }

    [Fact]
    public void Dem_va_goi_y_khop_StartsWith()
    {
        var random = new Random(1);
        string Word() => new(Enumerable.Range(0, 1 + random.Next(4)).Select(_ => (char)('a' + random.Next(3))).ToArray());
        for (int round = 0; round < 300; round++)
        {
            var words = Enumerable.Range(0, random.Next(8)).Select(_ => Word()).ToHashSet();
            TrieNode root = Build(words);
            Assert.Equal(words.Count, TrieLesson.CountWords(root));
            foreach (var (letter, child) in root.Children)
            {
                var expected = words.Where(word => word[0] == letter).Order(StringComparer.Ordinal);
                var result = new List<string>();
                TrieLesson.Suggest(child, letter.ToString(), result);
                Assert.Equal(expected, result.Order(StringComparer.Ordinal));
                Assert.Equal(expected.Count(), TrieLesson.CountWords(child));
            }
        }
    }

    [Fact]
    public void Tu_ngan_nam_trong_tu_dai()
    {
        TrieNode an = Build(["an", "anh"]).Children['a'].Children['n'];
        Assert.False(TrieMistakes.EndWrong(an));
        Assert.True(TrieMistakes.EndRight(an));
    }
}

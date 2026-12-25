namespace Lessons;

#region node
public class TrieNode
{
    // cạnh mang ký tự, trỏ tới nút con
    public Dictionary<char, TrieNode> Children = new();
    public bool IsWord; // có từ kết thúc đúng ở nút này
}
#endregion

public static class TrieLesson
{
    #region count
    // node là chỗ đứng sau khi đã đi hết tiền tố
    public static int CountWords(TrieNode node)
    {
        int count = node.IsWord ? 1 : 0;
        foreach (TrieNode child in node.Children.Values)
            count += CountWords(child);
        return count;
    }
    #endregion

    #region suggest
    // gom các từ nằm dưới node, path là tiền tố đã gõ
    public static void Suggest(TrieNode node, string path, List<string> result)
    {
        if (node.IsWord) result.Add(path); //# word
        foreach (var (letter, child) in node.Children)
            Suggest(child, path + letter, result); //# down
    } //# done
    #endregion
}

public static class TrieMistakes
{
    public static bool EndWrong(TrieNode node)
    {
        #region end-wrong
        // từ ngắn nằm trong từ dài: "an" trong "anh"
        bool isWord = node.Children.Count == 0;
        #endregion
        return isWord;
    }

    public static bool EndRight(TrieNode node)
    {
        #region end-right
        // hỏi cờ, đừng đoán từ việc có con hay không
        bool isWord = node.IsWord;
        #endregion
        return isWord;
    }
}
